import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitStoryResponseEventsEvidence {
  kind: string;
  label: string;
  url?: string | null;
  previewUrl?: string | null;
}

export function GetVaultMarketUnitStoryResponseEventsEvidenceFromJSON(json: any): GetVaultMarketUnitStoryResponseEventsEvidence {
  return GetVaultMarketUnitStoryResponseEventsEvidenceFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseEventsEvidenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseEventsEvidence {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'previewUrl': !exists(json, 'previewUrl') ? undefined : json['previewUrl'],
  };
}

export function GetVaultMarketUnitStoryResponseEventsEvidenceToJSON(value?: GetVaultMarketUnitStoryResponseEventsEvidence | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
    'url': value.url,
    'previewUrl': value.previewUrl,
  };
}

