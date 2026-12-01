import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketGemRateResponseItemGraders,
  GetVaultMarketGemRateResponseItemGradersFromJSON,
  GetVaultMarketGemRateResponseItemGradersFromJSONTyped,
  GetVaultMarketGemRateResponseItemGradersToJSON,
} from './GetVaultMarketGemRateResponseItemGraders.ts';

export interface GetVaultMarketGemRateResponseCategory {
  label: string;
  derived: boolean;
  graders: Array<GetVaultMarketGemRateResponseItemGraders>;
  n: number;
  methodVersion: number;
}

export function GetVaultMarketGemRateResponseCategoryFromJSON(json: any): GetVaultMarketGemRateResponseCategory {
  return GetVaultMarketGemRateResponseCategoryFromJSONTyped(json, false);
}

export function GetVaultMarketGemRateResponseCategoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGemRateResponseCategory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'derived': json['derived'],
    'graders': ((json['graders'] as Array<any>).map(GetVaultMarketGemRateResponseItemGradersFromJSON)),
    'n': json['n'],
    'methodVersion': json['methodVersion'],
  };
}

export function GetVaultMarketGemRateResponseCategoryToJSON(value?: GetVaultMarketGemRateResponseCategory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'derived': value.derived,
    'graders': ((value.graders as Array<any>).map(GetVaultMarketGemRateResponseItemGradersToJSON)),
    'n': value.n,
    'methodVersion': value.methodVersion,
  };
}

