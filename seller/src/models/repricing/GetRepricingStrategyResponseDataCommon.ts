import { exists, mapValues } from '../../runtime.ts';
export interface GetRepricingStrategyResponseDataCommon {
  key: string;
  label: string;
  type: GetRepricingStrategyResponseDataCommonTypeEnum;
  min?: number | null;
  max?: number | null;
  options?: Array<{ [key: string]: any; }> | null;
  description?: string | null;
}

export enum GetRepricingStrategyResponseDataCommonTypeEnum {
  Number = 'number',
  Select = 'select',
  Cents = 'cents',
  Integer = 'integer',
  Percent = 'percent'
}

export function GetRepricingStrategyResponseDataCommonFromJSON(json: any): GetRepricingStrategyResponseDataCommon {
  return GetRepricingStrategyResponseDataCommonFromJSONTyped(json, false);
}

export function GetRepricingStrategyResponseDataCommonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRepricingStrategyResponseDataCommon {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'type': json['type'],
    'min': !exists(json, 'min') ? undefined : json['min'],
    'max': !exists(json, 'max') ? undefined : json['max'],
    'options': !exists(json, 'options') ? undefined : json['options'],
    'description': !exists(json, 'description') ? undefined : json['description'],
  };
}

export function GetRepricingStrategyResponseDataCommonToJSON(value?: GetRepricingStrategyResponseDataCommon | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'type': value.type,
    'min': value.min,
    'max': value.max,
    'options': value.options,
    'description': value.description,
  };
}

