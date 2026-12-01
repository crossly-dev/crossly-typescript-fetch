import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3OrderFulfillmentResponseConsiderationCriteria {
  identifier: string;
  proof: Array<string>;
}

export function GetWeb3OrderFulfillmentResponseConsiderationCriteriaFromJSON(json: any): GetWeb3OrderFulfillmentResponseConsiderationCriteria {
  return GetWeb3OrderFulfillmentResponseConsiderationCriteriaFromJSONTyped(json, false);
}

export function GetWeb3OrderFulfillmentResponseConsiderationCriteriaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3OrderFulfillmentResponseConsiderationCriteria {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'identifier': json['identifier'],
    'proof': json['proof'],
  };
}

export function GetWeb3OrderFulfillmentResponseConsiderationCriteriaToJSON(value?: GetWeb3OrderFulfillmentResponseConsiderationCriteria | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'identifier': value.identifier,
    'proof': value.proof,
  };
}

