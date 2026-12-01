import { exists, mapValues } from '../../runtime.ts';
export interface GetProductionCandidateResponseCandidatesDesignBrief {
  materials?: string | null;
  finish?: string | null;
  colorway?: string | null;
  /**
   * Free-text packaging note (kept for back-compat; prefer `box` for detail).
   */
  packaging?: string | null;
  dimensions?: string | null;
  notes?: string | null;
  referenceImageUrls?: Array<string> | null;
  /**
   * Full designer control of the box / presentation.
   */
  box?: { [key: string]: any; } | null;
}

export function GetProductionCandidateResponseCandidatesDesignBriefFromJSON(json: any): GetProductionCandidateResponseCandidatesDesignBrief {
  return GetProductionCandidateResponseCandidatesDesignBriefFromJSONTyped(json, false);
}

export function GetProductionCandidateResponseCandidatesDesignBriefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionCandidateResponseCandidatesDesignBrief {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'materials': !exists(json, 'materials') ? undefined : json['materials'],
    'finish': !exists(json, 'finish') ? undefined : json['finish'],
    'colorway': !exists(json, 'colorway') ? undefined : json['colorway'],
    'packaging': !exists(json, 'packaging') ? undefined : json['packaging'],
    'dimensions': !exists(json, 'dimensions') ? undefined : json['dimensions'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'referenceImageUrls': !exists(json, 'referenceImageUrls') ? undefined : json['referenceImageUrls'],
    'box': !exists(json, 'box') ? undefined : json['box'],
  };
}

export function GetProductionCandidateResponseCandidatesDesignBriefToJSON(value?: GetProductionCandidateResponseCandidatesDesignBrief | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'materials': value.materials,
    'finish': value.finish,
    'colorway': value.colorway,
    'packaging': value.packaging,
    'dimensions': value.dimensions,
    'notes': value.notes,
    'referenceImageUrls': value.referenceImageUrls,
    'box': value.box,
  };
}

