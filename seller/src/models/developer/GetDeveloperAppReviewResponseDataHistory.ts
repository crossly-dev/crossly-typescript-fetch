import { exists, mapValues } from '../../runtime.ts';
export interface GetDeveloperAppReviewResponseDataHistory {
  id: string;
  subject: GetDeveloperAppReviewResponseDataHistorySubjectEnum;
  action: string;
  byCrossly: boolean;
  notes?: string | null;
  metadata: { [key: string]: any; };
  createdAt: string;
}

export enum GetDeveloperAppReviewResponseDataHistorySubjectEnum {
  Verification = 'verification',
  Certification = 'certification',
  ConformanceRun = 'conformance_run'
}

export function GetDeveloperAppReviewResponseDataHistoryFromJSON(json: any): GetDeveloperAppReviewResponseDataHistory {
  return GetDeveloperAppReviewResponseDataHistoryFromJSONTyped(json, false);
}

export function GetDeveloperAppReviewResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppReviewResponseDataHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'subject': json['subject'],
    'action': json['action'],
    'byCrossly': json['byCrossly'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'metadata': json['metadata'],
    'createdAt': json['createdAt'],
  };
}

export function GetDeveloperAppReviewResponseDataHistoryToJSON(value?: GetDeveloperAppReviewResponseDataHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'subject': value.subject,
    'action': value.action,
    'byCrossly': value.byCrossly,
    'notes': value.notes,
    'metadata': value.metadata,
    'createdAt': value.createdAt,
  };
}

