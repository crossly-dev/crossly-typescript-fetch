import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmDesignerCopyStateResponseData {
  state: GetCosmDesignerCopyStateResponseDataStateEnum;
}

export enum GetCosmDesignerCopyStateResponseDataStateEnum {
  Held = 'held',
  Minting = 'minting',
  Materialised = 'materialised'
}

export function GetCosmDesignerCopyStateResponseDataFromJSON(json: any): GetCosmDesignerCopyStateResponseData {
  return GetCosmDesignerCopyStateResponseDataFromJSONTyped(json, false);
}

export function GetCosmDesignerCopyStateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerCopyStateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'state': json['state'],
  };
}

export function GetCosmDesignerCopyStateResponseDataToJSON(value?: GetCosmDesignerCopyStateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'state': value.state,
  };
}

