import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorItemTemplateResponseDataBudgetPhone {
  triangles: number;
  drawCalls: number;
}

export function GetCreatorItemTemplateResponseDataBudgetPhoneFromJSON(json: any): GetCreatorItemTemplateResponseDataBudgetPhone {
  return GetCreatorItemTemplateResponseDataBudgetPhoneFromJSONTyped(json, false);
}

export function GetCreatorItemTemplateResponseDataBudgetPhoneFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponseDataBudgetPhone {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'triangles': json['triangles'],
    'drawCalls': json['drawCalls'],
  };
}

export function GetCreatorItemTemplateResponseDataBudgetPhoneToJSON(value?: GetCreatorItemTemplateResponseDataBudgetPhone | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'triangles': value.triangles,
    'drawCalls': value.drawCalls,
  };
}

