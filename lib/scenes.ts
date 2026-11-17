/** The generative scenes ShaderFrame can draw. The order matters: it is the index the shader receives. */
export const shaderScenes = ["ripple", "silk", "orb", "feed", "voice", "spectrum", "globe"] as const;
export type ShaderScene = (typeof shaderScenes)[number];
