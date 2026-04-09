// Complete bypass for Three.js types to avoid const type parameter issues
declare module 'three' {
  const three: any;
  export = three;
}

declare module '@react-three/fiber' {
  const fiber: any;
  export = fiber;
  export const Canvas: any;
  export const useFrame: any;
  export const useThree: any;
  export const useLoader: any;
  export const extend: any;
  export const useGraph: any;
  export const subscribe: any;
  export const invalidate: any;
  export const advance: any;
}

declare module '@react-three/drei' {
  const drei: any;
  export = drei;
  export const OrbitControls: any;
  export const Text: any;
  export const Box: any;
  export const Sphere: any;
  export const Line: any;
  export const Points: any;
  export const PointMaterial: any;
  export const ContactShadows: any;
  export const Environment: any;
  export const PerspectiveCamera: any;
  export const Html: any;
  export const Stats: any;
  export const Bounds: any;
  export const TransformControls: any;
  export const Grid: any;
  export const Plane: any;
  export const Circle: any;
  export const Cone: any;
  export const Cylinder: any;
  export const Torus: any;
  export const Tetrahedron: any;
  export const Octahedron: any;
  export const Icosahedron: any;
  export const Dodecahedron: any;
}
