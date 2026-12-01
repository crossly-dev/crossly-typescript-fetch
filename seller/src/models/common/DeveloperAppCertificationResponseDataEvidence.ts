import { exists, mapValues } from '../../runtime.ts';
export interface DeveloperAppCertificationResponseDataEvidence {
  kind: DeveloperAppCertificationResponseDataEvidenceKindEnum;
  url: string;
  note: string;
}

export enum DeveloperAppCertificationResponseDataEvidenceKindEnum {
  Other = 'other',
  Video = 'video',
  Policy = 'policy',
  ReportMenu = 'report_menu',
  Chat = 'chat'
}

export function DeveloperAppCertificationResponseDataEvidenceFromJSON(json: any): DeveloperAppCertificationResponseDataEvidence {
  return DeveloperAppCertificationResponseDataEvidenceFromJSONTyped(json, false);
}

export function DeveloperAppCertificationResponseDataEvidenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppCertificationResponseDataEvidence {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'url': json['url'],
    'note': json['note'],
  };
}

export function DeveloperAppCertificationResponseDataEvidenceToJSON(value?: DeveloperAppCertificationResponseDataEvidence | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'url': value.url,
    'note': value.note,
  };
}

