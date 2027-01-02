/**
 * Smooth damped spherical OrbitControls with mouse/touch support and animated camera presets.
 */
import * as THREE from 'three';

export class OrbitControls {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;
    this.target = new THREE.Vector3(0, 1.55, 0);

    this.spherical = new THREE.Spherical(5.6, Math.PI * 0.42, -0.48);
    this.targetSpherical = this.spherical.clone();
    this.desiredTarget = this.target.clone();

    this.damping = 0.12;
    this.autoRotate = false;
    this.autoRotateSpeed = 0.45; // rad/s
    this.minRadius = 1.4;
    this.maxRadius = 18.0;
    this.minPhi = 0.08;
    this.maxPhi = Math.PI * 0.495;

    this._mode = null; // 'orbit' | 'pan' | 'pinch'
    this._lastX = 0;
    this._lastY = 0;
    this._pinchDist = 0;

    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onWheel = this._onWheel.bind(this);
    this._onContextMenu = (e) => e.preventDefault();
    this._onTouchStart = this._onTouchStart.bind(this);
    this._onTouchMove = this._onTouchMove.bind(this);
    this._onTouchEnd = this._onTouchEnd.bind(this);

    domElement.addEventListener('mousedown', this._onPointerDown);
    window.addEventListener('mousemove', this._onPointerMove);
    window.addEventListener('mouseup', this._onPointerUp);
    domElement.addEventListener('wheel', this._onWheel, { passive: false });
    domElement.addEventListener('contextmenu', this._onContextMenu);
    domElement.addEventListener('touchstart', this._onTouchStart, { passive: false });
    domElement.addEventListener('touchmove', this._onTouchMove, { passive: false });
    domElement.addEventListener('touchend', this._onTouchEnd);

    this._applyImmediate();
  }

  setView(radius, phi, theta, targetVec, immediate = false) {
    this.targetSpherical.radius = THREE.MathUtils.clamp(radius, this.minRadius, this.maxRadius);
    this.targetSpherical.phi = THREE.MathUtils.clamp(phi, this.minPhi, this.maxPhi);
    // Keep theta continuous to take the shortest angular path
    const curTheta = this.spherical.theta;
    let delta = ((theta - curTheta + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (delta < -Math.PI) delta += Math.PI * 2;
    this.targetSpherical.theta = curTheta + delta;
    if (targetVec) this.desiredTarget.copy(targetVec);
    if (immediate) this._applyImmediate();
  }

  _applyImmediate() {
    this.spherical.copy(this.targetSpherical);
    this.target.copy(this.desiredTarget);
    this._syncCamera();
  }

  _syncCamera() {
    const offset = new THREE.Vector3().setFromSpherical(this.spherical);
    this.camera.position.copy(this.target).add(offset);
    this.camera.lookAt(this.target);
  }

  _onPointerDown(e) {
    if (e.button === 0 && !e.shiftKey) {
      this._mode = 'orbit';
    } else if (e.button === 2 || e.button === 1 || (e.button === 0 && e.shiftKey)) {
      this._mode = 'pan';
    }
    this._lastX = e.clientX;
    this._lastY = e.clientY;
  }

  _onPointerMove(e) {
    if (!this._mode) return;
    const dx = e.clientX - this._lastX;
    const dy = e.clientY - this._lastY;
    this._lastX = e.clientX;
    this._lastY = e.clientY;

    if (this._mode === 'orbit') {
      this.targetSpherical.theta -= dx * 0.0075;
      this.targetSpherical.phi = THREE.MathUtils.clamp(
        this.targetSpherical.phi - dy * 0.0065,
        this.minPhi,
        this.maxPhi
      );
    } else if (this._mode === 'pan') {
      this._pan(dx, dy);
    }
  }

  _onPointerUp() {
    this._mode = null;
  }

  _onWheel(e) {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.09 : 1 / 1.09;
    this.targetSpherical.radius = THREE.MathUtils.clamp(
      this.targetSpherical.radius * factor,
      this.minRadius,
      this.maxRadius
    );
  }

  _onTouchStart(e) {
    if (e.touches.length === 1) {
      this._mode = 'orbit';
      this._lastX = e.touches[0].clientX;
      this._lastY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
      this._mode = 'pinch';
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      this._pinchDist = Math.hypot(dx, dy);
    }
  }

  _onTouchMove(e) {
    if (!this._mode) return;
    e.preventDefault();
    if (this._mode === 'orbit' && e.touches.length === 1) {
      const dx = e.touches[0].clientX - this._lastX;
      const dy = e.touches[0].clientY - this._lastY;
      this._lastX = e.touches[0].clientX;
      this._lastY = e.touches[0].clientY;
      this.targetSpherical.theta -= dx * 0.008;
      this.targetSpherical.phi = THREE.MathUtils.clamp(
        this.targetSpherical.phi - dy * 0.007,
        this.minPhi,
        this.maxPhi
      );
    } else if (this._mode === 'pinch' && e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (this._pinchDist > 0) {
        const scale = this._pinchDist / dist;
        this.targetSpherical.radius = THREE.MathUtils.clamp(
          this.targetSpherical.radius * scale,
          this.minRadius,
          this.maxRadius
        );
      }
      this._pinchDist = dist;
    }
  }

  _onTouchEnd() {
    this._mode = null;
  }

  _pan(dx, dy) {
    const panScale = this.targetSpherical.radius * 0.0014;
    const right = new THREE.Vector3();
    const up = new THREE.Vector3();
    this.camera.matrixWorld.extractBasis(right, up, new THREE.Vector3());
    this.desiredTarget.addScaledVector(right, -dx * panScale);
    this.desiredTarget.addScaledVector(up, dy * panScale);
    this.desiredTarget.y = THREE.MathUtils.clamp(this.desiredTarget.y, 0.1, 6.0);
  }

  update(dt) {
    if (this.autoRotate && !this._mode) {
      this.targetSpherical.theta += this.autoRotateSpeed * dt;
    }
    const k = 1 - Math.pow(1 - this.damping, Math.max(dt * 60, 0.5));
    this.spherical.radius += (this.targetSpherical.radius - this.spherical.radius) * k;
    this.spherical.phi += (this.targetSpherical.phi - this.spherical.phi) * k;
    this.spherical.theta += (this.targetSpherical.theta - this.spherical.theta) * k;
    this.target.lerp(this.desiredTarget, k);
    this._syncCamera();
  }
}
