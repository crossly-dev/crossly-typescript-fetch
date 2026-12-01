import { exists, mapValues } from '../../runtime.ts';
export interface CreateMeTemplateApplyBulkResponse {
  matched: number;
  updated: number;
  unchanged: number;
  bulkJobId?: string | null;
}

export function CreateMeTemplateApplyBulkResponseFromJSON(json: any): CreateMeTemplateApplyBulkResponse {
  return CreateMeTemplateApplyBulkResponseFromJSONTyped(json, false);
}

export function CreateMeTemplateApplyBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateApplyBulkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matched': json['matched'],
    'updated': json['updated'],
    'unchanged': json['unchanged'],
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
  };
}

export function CreateMeTemplateApplyBulkResponseToJSON(value?: CreateMeTemplateApplyBulkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matched': value.matched,
    'updated': value.updated,
    'unchanged': value.unchanged,
    'bulkJobId': value.bulkJobId,
  };
}

