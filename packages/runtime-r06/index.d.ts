export const YINGJIE_RUNTIME_VERSION: 'yingjie-public-visual-r06-v1';
export const REVIEWED_VISUAL_IDENTITY: Readonly<{ ruleVersion: string; canonVersion: string; canonArtifactHash: string }>;
export const R06_VISUAL_IDENTITY: typeof REVIEWED_VISUAL_IDENTITY;
export interface VisualIdentity { readonly saveId: string; readonly branchId: 'root'; readonly ruleVersion: string;
  readonly canonVersion: string; readonly canonArtifactHash: string | null; }
export type VisualProjection = Readonly<{
  schemaVersion: 1; providerVersion: typeof YINGJIE_RUNTIME_VERSION; identity: VisualIdentity | null; sourceRevision: number | null;
}> & (
  | Readonly<{ eligible: false; reason: string }>
  | Readonly<{ eligible: true; reason: 'PUBLIC_CLEARANCE' | 'CURRENT_BLOCKED_OBSERVATION'; token: string;
      frame: Readonly<{ placeId: 'loc_wangqitai'; sublocationId: string | null; camera: 'detail'; cleared: boolean; gameMinute: number;
        sun: Readonly<{ altitudeDeg: number; azimuthDeg: number }> }>;
      plate: string; layers: readonly Readonly<{ src: string; kind: 'flock'; alt: string; brightness: 1 }>[]; caption: string }>
);
export function projectVisual(experience: unknown, expectedIdentity?: VisualIdentity): VisualProjection;

export type OmegaVisualPlan = Readonly<{eligible:false;reason:string}> | Readonly<{eligible:true;token:string;placeId:string;actorId:string;sourceEvent:string}>;
export function projectOmegaVisual(experience:unknown,expectedScope:VisualIdentity & {deletionEpoch:number;visibilityPolicyVersion:string},
  request:{sessionGeneration:number;sequence:number;taskId:string}):OmegaVisualPlan;
export function acceptsOmegaVisual(token:unknown,currentPlan:OmegaVisualPlan):boolean;
