#!/usr/bin/env python3
"""
Download OpenRA Red Alert 1 freeware asset archives and extract sprites (SHP),
terrain tiles (TMP), palettes (PAL with faction color remapping), and audio (AUD)
into red-alert/assets/extracted/ for local personal play.
"""

import argparse
import base64
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "raw_assets"
OUT_DIR = ROOT / "assets" / "extracted"

# OpenRA official installer definitions & mirror lists (Red Alert 1 freeware)
DOWNLOADS_YAML_URLS = [
    "https://raw.githubusercontent.com/OpenRA/OpenRA/bleed/mods/ra/installer/downloads.yaml",
    "https://raw.githubusercontent.com/OpenRA/OpenRA/next/mods/ra/installer/downloads.yaml",
]
MIRROR_LIST_URLS = [
    "https://www.openra.net/packages/ra-quickinstall-mirrors.txt",
    "http://www.openra.net/packages/ra-quickinstall-mirrors.txt",
]

# ---------------------------------------------------------------------------
# Westwood MIX hashing & parsing (TD / RA1)
# ---------------------------------------------------------------------------

def mix_id(filename: str) -> int:
    """Classic Command & Conquer / Red Alert 1 MIX filename hash."""
    raw = filename.upper().encode("ascii")
    acc = 0
    for i in range(0, len(raw), 4):
        chunk = raw[i : i + 4]
        val = 0
        for j, b in enumerate(chunk):
            val |= b << (8 * j)
        acc = ((((acc << 1) & 0xFFFFFFFF) | (acc >> 31)) + val) & 0xFFFFFFFF
    return acc


# Westwood RA1 MIX header RSA public key (ASN.1 DER: 0x02 0x28 + 40-byte modulus, e = 65537)
_WW_PUBKEY_RAW = base64.b64decode("AihRvNoIbTn85FZRYNZRcT+i6KpU+maCsEqr3Q5q+LDB5tH7Tz2qQ38V")
_WW_RSA_N = int.from_bytes(_WW_PUBKEY_RAW[2:], "big")
_WW_RSA_E = 65537


def _decrypt_blowfish_ecb(key: bytes, payload: bytes) -> bytes:
    from cryptography.hazmat.primitives.ciphers import Cipher, modes
    try:
        from cryptography.hazmat.decrepit.ciphers.algorithms import Blowfish
    except ImportError:
        from cryptography.hazmat.primitives.ciphers.algorithms import Blowfish
    dec = Cipher(Blowfish(key), modes.ECB()).decryptor()
    return dec.update(payload) + dec.finalize()


def _derive_ra1_blowfish_key(key_source_80: bytes) -> bytes:
    out = bytearray()
    for i in range(2):
        blk = key_source_80[i * 40 : (i + 1) * 40]
        c = int.from_bytes(blk, "little")
        m = pow(c, _WW_RSA_E, _WW_RSA_N)
        out.extend(m.to_bytes(39, "little"))
    return bytes(out[:56])


class MixArchive:
    """Reader for unencrypted & RA1 Blowfish-encrypted MIX archives."""

    def __init__(self, data: bytes, name: str = "<mem>"):
        self.data = data
        self.name = name
        self.entries = {}  # id -> (abs_offset, size)
        self._parse()

    def _parse(self):
        if len(self.data) < 6:
            return
        first_u16 = struct.unpack_from("<H", self.data, 0)[0]
        if first_u16 != 0:
            # Classic TD / RA1 unencrypted MIX
            count = first_u16
            header_end = 6 + count * 12
            if header_end > len(self.data):
                return
            for i in range(count):
                fid, off, size = struct.unpack_from("<III", self.data, 6 + i * 12)
                self.entries[fid] = (header_end + off, size)
        else:
            # Extended RA1 header: uint32 flags
            flags = struct.unpack_from("<I", self.data, 0)[0]
            encrypted = bool(flags & 0x00020000)
            if encrypted:
                if len(self.data) < 92:
                    return
                bf_key = _derive_ra1_blowfish_key(self.data[4:84])
                first_blk = _decrypt_blowfish_ecb(bf_key, self.data[84:92])
                count, _data_size = struct.unpack_from("<HI", first_blk, 0)
                total_header = 6 + count * 12
                padded_len = ((total_header + 7) // 8) * 8
                if 84 + padded_len > len(self.data):
                    return
                header_plain = _decrypt_blowfish_ecb(bf_key, self.data[84 : 84 + padded_len])
                data_start = 84 + padded_len
                for i in range(count):
                    fid, off, size = struct.unpack_from("<III", header_plain, 6 + i * 12)
                    self.entries[fid] = (data_start + off, size)
            else:
                count = struct.unpack_from("<H", self.data, 4)[0]
                header_end = 10 + count * 12
                if header_end > len(self.data):
                    return
                for i in range(count):
                    fid, off, size = struct.unpack_from("<III", self.data, 10 + i * 12)
                    self.entries[fid] = (header_end + off, size)

    def has(self, filename: str) -> bool:
        return mix_id(filename) in self.entries

    def get(self, filename: str):
        fid = mix_id(filename)
        entry = self.entries.get(fid)
        if not entry:
            return None
        off, size = entry
        return self.data[off : off + size]


# ---------------------------------------------------------------------------
# Westwood Format80 (LCW) and Format40 (XOR Delta) decompression
# ---------------------------------------------------------------------------

def decompress_format80(src: bytes, expected_size: int) -> bytearray:
    dst = bytearray(expected_size)
    sp = 0
    dp = 0
    src_len = len(src)
    relative = False
    if src_len > 0 and src[0] == 0:
        relative = True
        sp = 1

    while sp < src_len:
        cmd = src[sp]
        sp += 1

        if (cmd & 0x80) == 0:
            # Short relative copy (2 bytes)
            if sp >= src_len:
                break
            b2 = src[sp]
            sp += 1
            count = ((cmd >> 4) & 0x07) + 3
            rel = ((cmd & 0x0F) << 8) | b2
            src_pos = dp - rel
            for _ in range(count):
                if dp >= expected_size:
                    break
                dst[dp] = dst[src_pos] if 0 <= src_pos < expected_size else 0
                dp += 1
                src_pos += 1
        elif (cmd & 0xC0) == 0x80:
            # Literal copy or end-of-stream (0x80)
            count = cmd & 0x3F
            if count == 0:
                break
            end = min(count, src_len - sp, expected_size - dp)
            dst[dp : dp + end] = src[sp : sp + end]
            sp += count
            dp += end
        elif cmd == 0xFE:
            # Long RLE fill (4 bytes)
            if sp + 3 > src_len:
                break
            count = struct.unpack_from("<H", src, sp)[0]
            val = src[sp + 2]
            sp += 3
            end = min(dp + count, expected_size)
            dst[dp:end] = bytes([val]) * (end - dp)
            dp = end
        elif cmd == 0xFF:
            # Long copy (5 bytes)
            if sp + 4 > src_len:
                break
            count, pos = struct.unpack_from("<HH", src, sp)
            sp += 4
            src_pos = (dp - pos) if relative else pos
            for _ in range(count):
                if dp >= expected_size:
                    break
                dst[dp] = dst[src_pos] if 0 <= src_pos < expected_size else 0
                dp += 1
                src_pos += 1
        else:
            # Medium copy: 0xC0..0xFD (3 bytes)
            if sp + 2 > src_len:
                break
            count = (cmd & 0x3F) + 3
            pos = struct.unpack_from("<H", src, sp)[0]
            sp += 2
            src_pos = (dp - pos) if relative else pos
            for _ in range(count):
                if dp >= expected_size:
                    break
                dst[dp] = dst[src_pos] if 0 <= src_pos < expected_size else 0
                dp += 1
                src_pos += 1

    return dst


def apply_format40(dst: bytearray, src: bytes) -> None:
    sp = 0
    dp = 0
    src_len = len(src)
    dst_len = len(dst)

    while sp < src_len:
        cmd = src[sp]
        sp += 1
        if (cmd & 0x80) == 0:
            if cmd == 0:
                if sp + 2 > src_len:
                    break
                count = src[sp]
                val = src[sp + 1]
                sp += 2
                for _ in range(count):
                    if dp < dst_len:
                        dst[dp] ^= val
                    dp += 1
            else:
                count = cmd
                for _ in range(count):
                    if sp >= src_len:
                        break
                    if dp < dst_len:
                        dst[dp] ^= src[sp]
                    sp += 1
                    dp += 1
        else:
            count = cmd & 0x7F
            if count != 0:
                dp += count
            else:
                if sp + 2 > src_len:
                    break
                w = struct.unpack_from("<H", src, sp)[0]
                sp += 2
                if w == 0:
                    break
                if (w & 0x8000) == 0:
                    dp += w
                elif (w & 0xC000) == 0x8000:
                    c = w & 0x3FFF
                    for _ in range(c):
                        if sp >= src_len:
                            break
                        if dp < dst_len:
                            dst[dp] ^= src[sp]
                        sp += 1
                        dp += 1
                else:
                    c = w & 0x3FFF
                    if sp >= src_len:
                        break
                    val = src[sp]
                    sp += 1
                    for _ in range(c):
                        if dp < dst_len:
                            dst[dp] ^= val
                        dp += 1


# ---------------------------------------------------------------------------
# SHP / TMP / PAL decoders
# ---------------------------------------------------------------------------

def parse_palette(pal_bytes: bytes):
    """Parse 768-byte 6-bit VGA PAL into 256 (R, G, B, A) tuples."""
    colors = []
    for i in range(256):
        r = min(255, int(round(pal_bytes[i * 3] * 255 / 63)))
        g = min(255, int(round(pal_bytes[i * 3 + 1] * 255 / 63)))
        b = min(255, int(round(pal_bytes[i * 3 + 2] * 255 / 63)))
        a = 255
        if i == 0:
            r, g, b, a = 0, 0, 0, 0
        elif i == 4:
            # Westwood shadow pixel index
            r, g, b, a = 0, 0, 0, 115
        colors.append((r, g, b, a))
    return colors


def make_faction_palette(base_pal, ramp_rgb):
    """Remap RA1 house color indices 80..95 with a 16-step brightness ramp."""
    pal = list(base_pal)
    # Index 80 is brightest highlight, 95 is darkest shade in RA1 temperat.pal
    hi, mid, lo = ramp_rgb
    for step in range(16):
        t = step / 15.0
        if t < 0.5:
            u = t * 2.0
            r = int(hi[0] * (1 - u) + mid[0] * u)
            g = int(hi[1] * (1 - u) + mid[1] * u)
            b = int(hi[2] * (1 - u) + mid[2] * u)
        else:
            u = (t - 0.5) * 2.0
            r = int(mid[0] * (1 - u) + lo[0] * u)
            g = int(mid[1] * (1 - u) + lo[1] * u)
            b = int(mid[2] * (1 - u) + lo[2] * u)
        pal[80 + step] = (r, g, b, 255)
    return pal


def decode_shp(data: bytes):
    """Decode TD/RA1 SHP file -> (width, height, list[bytearray(width*height)])."""
    if len(data) < 14:
        raise ValueError("SHP too short")
    frames_count, _x, _y, width, height, _delta, _flags = struct.unpack_from("<HHHHHHH", data, 0)
    if frames_count == 0 or width == 0 or height == 0:
        raise ValueError(f"Invalid SHP header: frames={frames_count}, {width}x{height}")

    table_start = 14
    entries = []
    for i in range(frames_count + 2):
        off_pos = table_start + i * 8
        if off_pos + 8 > len(data):
            break
        raw_off, raw_ref = struct.unpack_from("<II", data, off_pos)
        offset = raw_off & 0x00FFFFFF
        fmt = (raw_off >> 24) & 0xFF
        ref_offset = raw_ref & 0x00FFFFFF
        ref_fmt = (raw_ref >> 24) & 0xFF
        entries.append((offset, fmt, ref_offset, ref_fmt))

    frame_size = width * height
    offset_to_idx = {}
    for idx in range(frames_count):
        offset_to_idx[entries[idx][0]] = idx

    decoded = [None] * frames_count

    for idx in range(frames_count):
        offset, fmt, ref_offset, ref_fmt = entries[idx]
        next_offset = entries[idx + 1][0] if idx + 1 < len(entries) else len(data)
        if next_offset <= offset or next_offset > len(data):
            next_offset = len(data)
        chunk = data[offset:next_offset]

        if fmt == 0x80:
            decoded[idx] = decompress_format80(chunk, frame_size)
        elif fmt == 0x40:
            base_idx = offset_to_idx.get(ref_offset)
            if base_idx is not None and decoded[base_idx] is not None:
                buf = bytearray(decoded[base_idx])
            elif idx > 0 and decoded[idx - 1] is not None:
                buf = bytearray(decoded[idx - 1])
            else:
                buf = bytearray(frame_size)
            apply_format40(buf, chunk)
            decoded[idx] = buf
        elif fmt == 0x20:
            if idx > 0 and decoded[idx - 1] is not None:
                buf = bytearray(decoded[idx - 1])
            else:
                buf = bytearray(frame_size)
            apply_format40(buf, chunk)
            decoded[idx] = buf
        else:
            # Fallback raw or empty frame
            buf = bytearray(frame_size)
            if fmt == 0 and len(chunk) >= frame_size:
                buf[:] = chunk[:frame_size]
            decoded[idx] = buf

    return width, height, decoded


def decode_tmp_ra1(data: bytes):
    """Decode RA1 TMP/TEM terrain tile file -> list of (24x24 bytearray or None)."""
    if len(data) < 40:
        return []
    width, height, count, _alloc, xdim, ydim, _size, img_start, _u3, _u4, _idx2, _u5, idx1 = struct.unpack_from(
        "<HHHHHHIIIIIII", data, 0
    )
    if width != 24 or height != 24 or count == 0:
        return []
    tile_bytes = width * height
    tiles = []
    # For clear1.tem, xdim/ydim can be 1,1 with count=16 tiles
    num_slots = count if (xdim * ydim <= 1) else max(count, xdim * ydim)
    for i in range(num_slots):
        if idx1 + i >= len(data):
            break
        tile_idx = data[idx1 + i]
        if tile_idx == 0xFF:
            tiles.append(None)
            continue
        pos = img_start + tile_idx * tile_bytes
        if pos + tile_bytes <= len(data):
            tiles.append(data[pos : pos + tile_bytes])
        else:
            tiles.append(None)
    return tiles


def save_strip_png(width: int, height: int, frames, palette, out_path: Path, opaque: bool = False):
    """Save decoded indexed frames as horizontal RGBA sprite strip PNG."""
    n = len(frames)
    img = Image.new("RGBA", (width * n, height), (0, 0, 0, 0))
    px = img.load()
    for fi, buf in enumerate(frames):
        x0 = fi * width
        for y in range(height):
            row = y * width
            for x in range(width):
                idx = buf[row + x]
                r, g, b, a = palette[idx]
                if opaque and idx == 0:
                    r, g, b, a = 0, 0, 0, 255
                if a:
                    px[x0 + x, y] = (r, g, b, a)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, optimize=True)


# ---------------------------------------------------------------------------
# Downloading OpenRA Freeware RA1 Assets
# ---------------------------------------------------------------------------

def http_get_text(url: str, timeout: int = 20) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "RedAlertFrontierAssetTool/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def download_file(url: str, dest: Path, timeout: int = 60) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(dest.suffix + ".part")
    req = urllib.request.Request(url, headers={"User-Agent": "RedAlertFrontierAssetTool/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp, open(tmp, "wb") as f:
        total = int(resp.headers.get("Content-Length") or 0)
        done = 0
        while True:
            chunk = resp.read(65536)
            if not chunk:
                break
            f.write(chunk)
            done += len(chunk)
            if total > 0:
                pct = done * 100 // total
                sys.stdout.write(f"\r  Downloading {dest.name}: {done // 1024} KB / {total // 1024} KB ({pct}%)")
                sys.stdout.flush()
    if total > 0:
        sys.stdout.write("\n")
    tmp.replace(dest)


def discover_mirror_urls():
    """Find live OpenRA Red Alert 1 freeware archive mirrors."""
    candidates = []
    # 1. Try OpenRA downloads.yaml first to get the authoritative mirror list URLs
    for yaml_url in DOWNLOADS_YAML_URLS:
        try:
            text = http_get_text(yaml_url, timeout=15)
            for m in re.findall(r"MirrorList:\s*(https?://\S+)", text):
                if "ra" in m.lower() and m not in MIRROR_LIST_URLS:
                    MIRROR_LIST_URLS.insert(0, m)
            for m in re.findall(r"URL:\s*(https?://\S+)", text):
                if m.lower().endswith((".zip", ".tar.gz", ".exe")) and "ra" in m.lower():
                    candidates.append(m)
            break
        except Exception as e:
            print(f"[info] Could not read {yaml_url}: {e}")

    # 2. Fetch mirror list text files
    seen_lists = set()
    for list_url in MIRROR_LIST_URLS:
        if list_url in seen_lists:
            continue
        seen_lists.add(list_url)
        try:
            text = http_get_text(list_url, timeout=15)
            for line in text.splitlines():
                line = line.strip()
                if line.startswith(("http://", "https://")) and line not in candidates:
                    candidates.append(line)
            if candidates:
                break
        except Exception as e:
            print(f"[info] Mirror list {list_url} failed: {e}")

    # Deduplicate keeping order
    out = []
    for c in candidates:
        if c not in out:
            out.append(c)
    return out


def download_ra1_assets():
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    # Check if .mix files already exist in raw_assets
    existing_mixes = list(RAW_DIR.rglob("*.mix")) + list(RAW_DIR.rglob("*.MIX"))
    if any(p.name.lower() == "conquer.mix" for p in existing_mixes):
        print(f"[ok] Found existing MIX archives in {RAW_DIR} ({len(existing_mixes)} files).")
        return

    archive_path = RAW_DIR / "ra-quickinstall.zip"
    if not archive_path.exists():
        mirrors = discover_mirror_urls()
        if not mirrors:
            raise RuntimeError("No OpenRA Red Alert 1 freeware mirror URLs found.")
        print(f"[info] Found {len(mirrors)} mirror candidate(s). Trying download...")
        last_err = None
        for url in mirrors:
            print(f"[download] Trying {url}")
            try:
                download_file(url, archive_path, timeout=90)
                if archive_path.stat().st_size > 1_000_000:
                    print(f"[ok] Downloaded {archive_path.name} ({archive_path.stat().st_size // 1024} KB)")
                    break
            except Exception as e:
                last_err = e
                print(f"[warn] Failed {url}: {e}")
                if archive_path.exists():
                    archive_path.unlink()
        if not archive_path.exists():
            raise RuntimeError(f"All mirrors failed. Last error: {last_err}")

    # Extract zip if it is a zip archive
    if zipfile.is_zipfile(archive_path):
        print(f"[extract] Unzipping {archive_path.name} into {RAW_DIR}...")
        with zipfile.ZipFile(archive_path, "r") as zf:
            zf.extractall(RAW_DIR)
    else:
        print(f"[warn] {archive_path.name} is not a zip file; inspecting...")


# ---------------------------------------------------------------------------
# Asset Catalog & Extraction
# ---------------------------------------------------------------------------

# Sprites to extract: key -> (candidate filenames in priority order, needs_faction_remap)
SPRITE_SPECS = {
    # Buildings
    "fact": (["fact.shp", "fact.tem"], True),
    "factmake": (["factmake.shp", "factmake.tem"], True),
    "powr": (["powr.shp", "powr.tem"], True),
    "powrmake": (["powrmake.shp", "powrmake.tem"], True),
    "apwr": (["apwr.shp", "apwr.tem"], True),
    "apwrmake": (["apwrmake.shp", "apwrmake.tem"], True),
    "proc": (["proc.shp", "proc.tem"], True),
    "procmake": (["procmake.shp", "procmake.tem"], True),
    "silo": (["silo.shp", "silo.tem"], True),
    "silomake": (["silomake.shp", "silomake.tem"], True),
    "tent": (["tent.shp", "tent.tem"], True),
    "tentmake": (["tentmake.shp", "tentmake.tem"], True),
    "barr": (["barr.shp", "barr.tem"], True),
    "barrmake": (["barrmake.shp", "barrmake.tem"], True),
    "weap": (["weap.shp", "weap.tem"], True),
    "weap2": (["weap2.shp", "weap2.tem"], True),
    "weapmake": (["weapmake.shp", "weapmake.tem"], True),
    "dome": (["dome.shp", "dome.tem"], True),
    "domemake": (["domemake.shp", "domemake.tem"], True),
    "atek": (["atek.shp", "atek.tem"], True),
    "stek": (["stek.shp", "stek.tem"], True),
    "fcom": (["fcom.shp", "fcom.tem", "gap.shp", "gap.tem"], True),
    "gap": (["gap.shp", "gap.tem"], True),
    "fix": (["fix.shp", "fix.tem"], True),
    "mslo": (["mslo.shp", "mslo.tem"], True),
    # Defenses & Walls
    "brik": (["brik.shp", "brik.tem"], False),
    "pbox": (["pbox.shp", "pbox.tem"], True),
    "hbox": (["hbox.shp", "hbox.tem"], True),
    "gun": (["gun.shp", "gun.tem"], True),
    "ftur": (["ftur.shp", "ftur.tem"], True),
    "tsla": (["tsla.shp", "tsla.tem"], True),
    "tslamake": (["tslamake.shp", "tslamake.tem"], True),
    # Wild strategic landmarks
    "oil": (["v19.tem", "v19.shp", "hosp.shp", "hosp.tem"], True),
    "relic": (["bio.shp", "bio.tem", "miss.shp", "miss.tem", "atek.shp"], True),
    "wcrate": (["wcrate.shp"], False),
    # Infantry
    "e1": (["e1.shp"], True),
    "e2": (["e2.shp"], True),
    "e3": (["e3.shp"], True),
    "e6": (["e6.shp"], True),
    "e7": (["e7.shp"], True),
    "dog": (["dog.shp"], True),
    # Vehicles & Aircraft
    "mcv": (["mcv.shp"], True),
    "harv": (["harv.shp"], True),
    "jeep": (["jeep.shp"], True),
    "1tnk": (["1tnk.shp"], True),
    "2tnk": (["2tnk.shp"], True),
    "3tnk": (["3tnk.shp"], True),
    "4tnk": (["4tnk.shp"], True),
    "v2rl": (["v2rl.shp"], True),
    "apc": (["apc.shp"], True),
    "arty": (["arty.shp"], True),
    "badr": (["badr.shp", "mig.shp"], True),
    # Ore & Gems
    "gold01": (["gold01.tem", "gold01.shp"], False),
    "gold02": (["gold02.tem", "gold02.shp"], False),
    "gold03": (["gold03.tem", "gold03.shp"], False),
    "gold04": (["gold04.tem", "gold04.shp"], False),
    "gem01": (["gem01.tem", "gem01.shp"], False),
    "gem02": (["gem02.tem", "gem02.shp"], False),
    "gem03": (["gem03.tem", "gem03.shp"], False),
    "gem04": (["gem04.tem", "gem04.shp"], False),
    # Trees (Temperate)
    "t01": (["t01.tem"], False),
    "t02": (["t02.tem"], False),
    "t05": (["t05.tem"], False),
    "t08": (["t08.tem"], False),
    "t11": (["t11.tem"], False),
    "tc01": (["tc01.tem"], False),
    "tc02": (["tc02.tem"], False),
    # Effects & Explosions
    "fball1": (["fball1.shp"], False),
    "veh-hit1": (["veh-hit1.shp"], False),
    "veh-hit2": (["veh-hit2.shp"], False),
    "art-exp1": (["art-exp1.shp"], False),
    "frag1": (["frag1.shp"], False),
    "piff": (["piff.shp"], False),
    "piffpiff": (["piffpiff.shp"], False),
    "smoke_m": (["smoke_m.shp"], False),
    "fire1": (["fire1.shp"], False),
    "fire2": (["fire2.shp"], False),
    "atomsfx": (["atomsfx.shp"], False),
    "napalm1": (["napalm1.shp"], False),
    "dragon": (["dragon.shp"], False),
    "120mm": (["120mm.shp"], False),
}

# Classic 64x48 sidebar cameo icons (in hires.mix / lores.mix)
ICON_SPECS = {
    "powr": ["powricon.shp"],
    "apwr": ["apwricon.shp"],
    "proc": ["procicon.shp"],
    "silo": ["siloicon.shp"],
    "tent": ["tenticon.shp"],
    "barr": ["barricon.shp"],
    "weap": ["weapicon.shp"],
    "dome": ["domeicon.shp"],
    "atek": ["atekicon.shp"],
    "stek": ["stekicon.shp"],
    "fcom": ["fcomicon.shp", "gapicon.shp", "domeicon.shp"],
    "fix": ["fixicon.shp"],
    "brik": ["brikicon.shp"],
    "pbox": ["pboxicon.shp"],
    "gun": ["gunicon.shp"],
    "ftur": ["fturicon.shp"],
    "tsla": ["tslaicon.shp"],
    "e1": ["e1icon.shp"],
    "e2": ["e2icon.shp"],
    "e3": ["e3icon.shp"],
    "e7": ["e7icon.shp"],
    "dog": ["dogicon.shp"],
    "mcv": ["mcvicon.shp"],
    "harv": ["harvicon.shp"],
    "jeep": ["jeepicon.shp"],
    "1tnk": ["1tnkicon.shp"],
    "2tnk": ["2tnkicon.shp"],
    "3tnk": ["3tnkicon.shp"],
    "4tnk": ["4tnkicon.shp"],
    "v2rl": ["v2rlicon.shp"],
    "airstrike": ["badricon.shp", "migicon.shp", "yakicon.shp", "heliicon.shp", "hpadicon.shp"],
    "nuke": ["atomicon.shp", "msloicon.shp"],
}

# Classic EVA announcer speech (speech.mix) & SFX/unit voices (sounds.mix / allies.mix / russian.mix)
AUDIO_SPECS = {
    # EVA announcements
    "eva_construction_complete": ["conscmp1.aud"],
    "eva_building": ["abldgin1.aud", "bldgprg1.aud"],
    "eva_unit_ready": ["unitrdy1.aud"],
    "eva_low_power": ["lopower1.aud"],
    "eva_insufficient_funds": ["nofunds1.aud"],
    "eva_base_under_attack": ["baseatk1.aud"],
    "eva_unit_lost": ["unitlst1.aud"],
    "eva_new_options": ["newopt1.aud"],
    "eva_mission_accomplished": ["misnwon1.aud"],
    "eva_mission_failed": ["misnlst1.aud"],
    "eva_silos_needed": ["silond1.aud"],
    "eva_canceled": ["cancld1.aud"],
    "eva_on_hold": ["onhold1.aud"],
    "eva_cannot_deploy": ["nodeply1.aud"],
    "eva_reinforcements": ["reinfor1.aud"],
    "eva_enemy_approaching": ["enmyapp1.aud"],
    "eva_select_target": ["slcttgt1.aud"],
    "eva_nuke_prepped": ["aprep1.aud"],
    "eva_nuke_launched": ["alaunch1.aud"],
    "eva_nuke_ready": ["aready1.aud"],
    "eva_repairing": ["repair1.aud"],
    "eva_iron_ready": ["ironrdy1.aud"],
    "eva_chrono_ready": ["chrordy1.aud"],
    # Allied unit voices
    "voice_ack1": ["affirm1.v01", "affirm1.v00"],
    "voice_ack2": ["ackno.v01", "ackno.v00"],
    "voice_ack3": ["roger.v01"],
    "voice_ack4": ["ugotit.v01"],
    "voice_sel1": ["await1.v01", "await1.v00"],
    "voice_sel2": ["yessir1.v01", "yessir1.v00"],
    "voice_sel3": ["report1.v01", "report1.v00"],
    "voice_sel4": ["ready.v01"],
    "voice_veh": ["vehic1.v00"],
    # Soviet unit voices
    "voice_ru_ack1": ["affirm1.r01", "affirm1.r00"],
    "voice_ru_ack2": ["ackno.r01", "ackno.r00"],
    "voice_ru_ack3": ["roger.r01"],
    "voice_ru_ack4": ["ugotit.r01"],
    "voice_ru_sel1": ["await1.r01", "await1.r00"],
    "voice_ru_sel2": ["yessir1.r01", "yessir1.r00"],
    "voice_ru_sel3": ["report1.r01", "report1.r00"],
    "voice_ru_veh": ["vehic1.r00"],
    # Special unit voices
    "voice_dog": ["dogy1.aud", "dogw5.aud"],
    "voice_dog_bark": ["dogg5p.aud", "dogw6.aud"],
    "voice_tanya_sel": ["yeah1.aud", "cmon1.aud"],
    "voice_tanya_ack": ["onit1.aud", "tuffguy1.aud", "laugh1.aud"],
    "voice_tanya_c4": ["bombit1.aud", "laugh1.aud"],
    # Combat & UI SFX
    "sfx_cannon1": ["cannon1.aud"],
    "sfx_cannon2": ["cannon2.aud"],
    "sfx_mgun": ["gun11.aud", "gun27.aud"],
    "sfx_rifle": ["gun5.aud", "gun13.aud"],
    "sfx_rocket": ["missile6.aud", "missile1.aud"],
    "sfx_v2": ["missile7.aud", "missile1.aud"],
    "sfx_tesla": ["tesla1.aud"],
    "sfx_tesla_charge": ["tslachg2.aud"],
    "sfx_flame": ["firebl3.aud"],
    "sfx_grenade": ["grenade1.aud"],
    "sfx_kaboom1": ["kaboom12.aud", "kaboom1.aud"],
    "sfx_kaboom2": ["kaboom22.aud", "kaboom25.aud"],
    "sfx_kaboom_big": ["kaboom30.aud", "kaboom15.aud"],
    "sfx_crumble": ["kaboom25.aud", "mineblo1.aud"],
    "sfx_build": ["build5.aud"],
    "sfx_cash": ["cashup1.aud"],
    "sfx_sell": ["cashturn.aud"],
    "sfx_click": ["bleep9.aud", "bleep5.aud"],
    "sfx_alert": ["bleep17.aud", "bleep12.aud"],
    "sfx_relic": ["chrono2.aud", "ironcur9.aud"],
    "sfx_die": ["guyokay1.aud"],
}


def load_all_mixes(search_dir: Path):
    """Load all .mix archives (and unpack nested .mix if any) from search_dir."""
    mixes = {}
    for p in sorted(search_dir.rglob("*")):
        if p.is_file() and p.suffix.lower() == ".mix":
            try:
                m = MixArchive(p.read_bytes(), p.name)
                if m.entries:
                    mixes[p.name.lower()] = m
            except Exception as e:
                print(f"[warn] Skipping MIX {p.name}: {e}")
    # Also check for nested standard MIX files inside redalert.mix / main.mix if unencrypted
    nested_names = [
        "conquer.mix", "temperat.mix", "hires.mix", "lores.mix", "local.mix",
        "sounds.mix", "speech.mix", "allies.mix", "russian.mix", "scores.mix",
    ]
    for parent in list(mixes.values()):
        for nm in nested_names:
            if nm not in mixes and parent.has(nm):
                try:
                    sub = MixArchive(parent.get(nm), nm)
                    if sub.entries:
                        mixes[nm] = sub
                except Exception as e:
                    print(f"[warn] Skipping nested MIX {nm}: {e}")
    return mixes


def find_in_mixes(mixes, preferred_order, candidate_names):
    for mname in preferred_order:
        m = mixes.get(mname)
        if not m:
            continue
        for fname in candidate_names:
            data = m.get(fname)
            if data:
                return fname, mname, data
    for mname, m in mixes.items():
        if mname in preferred_order:
            continue
        for fname in candidate_names:
            data = m.get(fname)
            if data:
                return fname, mname, data
    return None, None, None


def decode_aud_to_wav(aud_bytes: bytes, out_wav: Path) -> bool:
    """Convert Westwood .aud to browser-friendly WAV via ffmpeg."""
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".aud", delete=False) as tf:
        tf.write(aud_bytes)
        tmp_path = Path(tf.name)
    try:
        res = subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp_path), "-ar", "22050", "-ac", "1", str(out_wav)],
            capture_output=True,
            text=True,
        )
        return res.returncode == 0 and out_wav.exists() and out_wav.stat().st_size > 100
    finally:
        tmp_path.unlink(missing_ok=True)


def extract_all(source_dir: Path):
    mixes = load_all_mixes(source_dir)
    if not mixes:
        raise RuntimeError(f"No readable .mix files found under {source_dir}")
    print(f"[info] Loaded {len(mixes)} MIX archives: {', '.join(sorted(mixes.keys()))}")

    # 1. Load temperate palette
    pal_name, pal_mix, pal_bytes = find_in_mixes(
        mixes,
        ["local.mix", "temperat.mix", "conquer.mix", "allies.mix", "russian.mix"],
        ["temperat.pal", "palette.pal"],
    )
    if not pal_bytes or len(pal_bytes) < 768:
        raise RuntimeError("Could not find temperat.pal in MIX archives")
    print(f"[ok] Loaded palette {pal_name} from {pal_mix}")

    base_pal = parse_palette(pal_bytes)
    palettes = {
        "neutral": base_pal,
        # Player Allies: vivid classic cobalt / sky steel blue
        "allies": make_faction_palette(base_pal, ((155, 220, 255), (42, 128, 232), (14, 42, 112))),
        # Soviet / Red: iconic crisp crimson red
        "soviet": make_faction_palette(base_pal, ((255, 130, 120), (218, 34, 34), (96, 12, 14))),
        # Enemy alternate purple/crimson for Soviet-player campaigns
        "enemy_purple": make_faction_palette(base_pal, ((245, 155, 255), (170, 48, 210), (74, 16, 102))),
    }

    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    (OUT_DIR / "sprites").mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "icons").mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "audio").mkdir(parents=True, exist_ok=True)

    manifest = {
        "source": "OpenRA Red Alert 1 Freeware Package",
        "tileSize": 24,
        "terrain": {},
        "sprites": {},
        "icons": {},
        "audio": {},
    }

    # 2. Extract temperate terrain tiles into terrain.png (horizontal 24x24 atlas)
    terrain_tiles = []
    terrain_groups = {}

    def add_tmp_group(group_name, candidates, max_tiles=16):
        fname, mname, data = find_in_mixes(mixes, ["temperat.mix"], candidates)
        if not data:
            return
        tiles = [t for t in decode_tmp_ra1(data) if t is not None][:max_tiles]
        if not tiles:
            return
        start_idx = len(terrain_tiles)
        terrain_tiles.extend(tiles)
        terrain_groups[group_name] = {
            "start": start_idx,
            "count": len(tiles),
            "source": f"{mname}:{fname}",
        }

    add_tmp_group("clear", ["clear1.tem"], max_tiles=16)
    add_tmp_group("water", ["w1.tem", "w2.tem"], max_tiles=8)
    add_tmp_group("road", ["d01.tem", "d04.tem", "d07.tem", "d12.tem"], max_tiles=8)
    add_tmp_group("dirt", ["s01.tem", "s02.tem", "s09.tem", "p01.tem"], max_tiles=12)
    add_tmp_group("rock", ["s13.tem", "s14.tem", "s29.tem", "s30.tem", "b1.tem", "b2.tem"], max_tiles=12)
    add_tmp_group("shore", ["sh01.tem", "sh02.tem", "sh11.tem", "sh17.tem"], max_tiles=12)
    add_tmp_group("bridge", ["br1.tem", "br2.tem"], max_tiles=8)

    if terrain_tiles:
        save_strip_png(24, 24, terrain_tiles, base_pal, OUT_DIR / "terrain.png", opaque=True)
        manifest["terrain"] = {
            "file": "terrain.png",
            "tileSize": 24,
            "totalTiles": len(terrain_tiles),
            "groups": terrain_groups,
        }
        print(f"[ok] Extracted {len(terrain_tiles)} terrain tiles -> terrain.png ({', '.join(terrain_groups.keys())})")

    # 3. Extract SHP sprites
    sprite_mix_order = ["conquer.mix", "temperat.mix", "allies.mix", "russian.mix", "local.mix", "hires.mix"]
    extracted_sprites = 0
    for key, (candidates, remappable) in SPRITE_SPECS.items():
        fname, mname, data = find_in_mixes(mixes, sprite_mix_order, candidates)
        if not data:
            print(f"[miss] Sprite '{key}' not found ({candidates})")
            continue
        try:
            w, h, frames = decode_shp(data)
        except Exception as e:
            print(f"[warn] Failed decoding SHP '{key}' ({fname}): {e}")
            continue

        entry = {
            "w": w,
            "h": h,
            "frames": len(frames),
            "source": f"{mname}:{fname}",
            "files": {},
        }
        variants = ["allies", "soviet", "neutral"] if remappable else ["neutral"]
        for v in variants:
            rel = f"sprites/{key}_{v}.png"
            save_strip_png(w, h, frames, palettes[v], OUT_DIR / rel)
            entry["files"][v] = rel
        manifest["sprites"][key] = entry
        extracted_sprites += 1

    print(f"[ok] Extracted {extracted_sprites}/{len(SPRITE_SPECS)} sprite sheets.")

    # 4. Extract 64x48 sidebar cameo icons
    icon_mix_order = ["hires.mix", "allies.mix", "russian.mix", "conquer.mix", "lores.mix"]
    extracted_icons = 0
    for key, candidates in ICON_SPECS.items():
        fname, mname, data = find_in_mixes(mixes, icon_mix_order, candidates)
        if not data:
            print(f"[miss] Icon '{key}' not found ({candidates})")
            continue
        try:
            w, h, frames = decode_shp(data)
            rel = f"icons/{key}.png"
            save_strip_png(w, h, [frames[0]], base_pal, OUT_DIR / rel, opaque=True)
            manifest["icons"][key] = {"file": rel, "w": w, "h": h, "source": f"{mname}:{fname}"}
            extracted_icons += 1
        except Exception as e:
            print(f"[warn] Failed decoding icon '{key}' ({fname}): {e}")

    print(f"[ok] Extracted {extracted_icons}/{len(ICON_SPECS)} sidebar icons.")

    # 5. Extract EVA voice lines & combat SFX (.aud -> .wav)
    audio_mix_order = ["speech.mix", "sounds.mix", "allies.mix", "russian.mix", "conquer.mix"]
    extracted_audio = 0
    for key, candidates in AUDIO_SPECS.items():
        fname, mname, data = find_in_mixes(mixes, audio_mix_order, candidates)
        if not data:
            continue
        rel = f"audio/{key}.wav"
        if decode_aud_to_wav(data, OUT_DIR / rel):
            manifest["audio"][key] = {"file": rel, "source": f"{mname}:{fname}"}
            extracted_audio += 1
        else:
            print(f"[warn] ffmpeg could not decode {mname}:{fname}")

    # Also check for any standalone .aud files directly inside raw_assets (e.g. expand/)
    print(f"[ok] Extracted {extracted_audio}/{len(AUDIO_SPECS)} audio clips.")

    # 6. Check for optional music in scores.mix
    music_list = []
    if "scores.mix" in mixes:
        for track in ["hm2.aud", "hellmrch.aud", "bigf226m.aud", "crus226m.aud", "fac1226m.aud", "run1226m.aud", "work226m.aud"]:
            data = mixes["scores.mix"].get(track)
            if data:
                stem = Path(track).stem
                rel = f"audio/music_{stem}.wav"
                if decode_aud_to_wav(data, OUT_DIR / rel):
                    music_list.append(rel)
    manifest["music"] = music_list
    if music_list:
        print(f"[ok] Extracted {len(music_list)} original RA1 music track(s).")

    manifest_path = OUT_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"[done] Wrote {manifest_path}")

    # 7. Emit offline browser bundle (assets_bundle.js) so double-clicking index.html via file:// works with zero server!
    images_b64 = {}
    if manifest["terrain"].get("file"):
        rel = manifest["terrain"]["file"]
        raw = (OUT_DIR / rel).read_bytes()
        images_b64[rel] = "data:image/png;base64," + base64.b64encode(raw).decode("ascii")
    for sp in manifest["sprites"].values():
        for rel in sp["files"].values():
            raw = (OUT_DIR / rel).read_bytes()
            images_b64[rel] = "data:image/png;base64," + base64.b64encode(raw).decode("ascii")
    for ic in manifest["icons"].values():
        rel = ic["file"]
        raw = (OUT_DIR / rel).read_bytes()
        images_b64[rel] = "data:image/png;base64," + base64.b64encode(raw).decode("ascii")

    audio_b64 = {}
    for au in manifest["audio"].values():
        rel = au["file"]
        raw = (OUT_DIR / rel).read_bytes()
        audio_b64[rel] = base64.b64encode(raw).decode("ascii")

    bundle_path = OUT_DIR / "assets_bundle.js"
    bundle_obj = {
        "manifest": manifest,
        "images": images_b64,
        "audio": audio_b64,
    }
    bundle_path.write_text(
        "window.__RA_ASSET_BUNDLE = " + json.dumps(bundle_obj, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"[done] Wrote offline file:// bundle {bundle_path} ({bundle_path.stat().st_size // 1024} KB)")


def main():
    parser = argparse.ArgumentParser(description="Fetch and extract Red Alert 1 freeware assets.")
    parser.add_argument("--download-only", action="store_true", help="Only download raw archives.")
    parser.add_argument("--extract-only", action="store_true", help="Only extract from existing raw_assets.")
    parser.add_argument("--local-dir", type=Path, default=None, help="Extract from a local Red Alert directory.")
    args = parser.parse_args()

    source_dir = args.local_dir if args.local_dir else RAW_DIR

    if not args.extract_only and not args.local_dir:
        download_ra1_assets()
    if not args.download_only:
        extract_all(source_dir)


if __name__ == "__main__":
    main()
