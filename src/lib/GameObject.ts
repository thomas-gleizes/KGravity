import type { Vector } from "./types.ts";
import { Mesh, MeshBasicMaterial, SphereGeometry } from "three";

const G = 6.6743e-11;

export class GameObject {
  private position: Vector;
  private velocity: Vector;
  public readonly density: number;
  public readonly radius: number;

  private mesh: Mesh;

  constructor(
    position: Vector,
    velocity: Vector,
    density: number,
    radius: number,
  ) {
    this.position = position;
    this.velocity = velocity;
    this.density = density;
    this.radius = radius;

    const geometry = new SphereGeometry(0.4, 16, 16);
    const material = new MeshBasicMaterial({
      color: 0x0077ff,
      wireframe: true,
    });
    this.mesh = new Mesh(geometry, material);
  }

  getMesh(): Mesh {
    return this.mesh;
  }

  getMass(): number {
    return this.density * (4 / 3) * Math.PI * Math.pow(this.radius, 3);
  }

  getGravity(other: GameObject): number {
    const dx = other.position.x - this.position.x;
    const dy = other.position.y - this.position.y;
    const dz = other.position.z - this.position.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    return (G * (this.getMass() * other.getMass())) / (distance * distance);
  }

  applyGravity(objects: GameObject[], dt: number) {
    let ax = 0,
      ay = 0,
      az = 0;

    for (const other of objects) {
      if (other === this) continue;

      const dx = other.position.x - this.position.x;
      const dy = other.position.y - this.position.y;
      const dz = other.position.z - this.position.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      const dist = Math.sqrt(distSq);

      const force = (G * (this.getMass() * other.getMass())) / distSq;
      const accel = force / this.getMass();

      ax += accel * (dx / dist);
      ay += accel * (dy / dist);
      az += accel * (dz / dist);
    }

    // Update velocity
    this.velocity.x += ax * dt;
    this.velocity.y += ay * dt;
    this.velocity.z += az * dt;

    // Update position
    this.position.x += this.velocity.x * dt;
    this.position.y += this.velocity.y * dt;
    this.position.z += this.velocity.z * dt;
  }
}
