import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketKeyStatResponseGemRateOneOf1Category {
  label: string;
  derived: boolean;
  graders: Array<{ [key: string]: any; }>;
  n: number;
  methodVersion: number;
}

export function GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSON(json: any): GetVaultMarketKeyStatResponseGemRateOneOf1Category {
  return GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSONTyped(json, false);
}

export function GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketKeyStatResponseGemRateOneOf1Category {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'derived': json['derived'],
    'graders': json['graders'],
    'n': json['n'],
    'methodVersion': json['methodVersion'],
  };
}

export function GetVaultMarketKeyStatResponseGemRateOneOf1CategoryToJSON(value?: GetVaultMarketKeyStatResponseGemRateOneOf1Category | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'derived': value.derived,
    'graders': value.graders,
    'n': value.n,
    'methodVersion': value.methodVersion,
  };
}

