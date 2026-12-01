import { exists, mapValues } from '../../runtime.ts';
export interface CreateMeTemplateApplyBulkRequest {
  ids: Array<string>;
  mode?: CreateMeTemplateApplyBulkRequestModeEnum;
}

export enum CreateMeTemplateApplyBulkRequestModeEnum {
  Overwrite = 'overwrite',
  FillEmpty = 'fill_empty'
}

export function CreateMeTemplateApplyBulkRequestFromJSON(json: any): CreateMeTemplateApplyBulkRequest {
  return CreateMeTemplateApplyBulkRequestFromJSONTyped(json, false);
}

export function CreateMeTemplateApplyBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateApplyBulkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
  };
}

export function CreateMeTemplateApplyBulkRequestToJSON(value?: CreateMeTemplateApplyBulkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
    'mode': value.mode,
  };
}

