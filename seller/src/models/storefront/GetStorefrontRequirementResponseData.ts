import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontRequirementResponseDataMissingItem,
  GetStorefrontRequirementResponseDataMissingItemFromJSON,
  GetStorefrontRequirementResponseDataMissingItemFromJSONTyped,
  GetStorefrontRequirementResponseDataMissingItemToJSON,
} from './GetStorefrontRequirementResponseDataMissingItem.ts';
import {
  GetStorefrontRequirementResponseDataRequirements,
  GetStorefrontRequirementResponseDataRequirementsFromJSON,
  GetStorefrontRequirementResponseDataRequirementsFromJSONTyped,
  GetStorefrontRequirementResponseDataRequirementsToJSON,
} from './GetStorefrontRequirementResponseDataRequirements.ts';

export interface GetStorefrontRequirementResponseData {
  ok: boolean;
  missing: Array<GetStorefrontRequirementResponseDataMissingItem>;
  fix: { [key: string]: any; };
  requirements: Array<GetStorefrontRequirementResponseDataRequirements>;
}

export function GetStorefrontRequirementResponseDataFromJSON(json: any): GetStorefrontRequirementResponseData {
  return GetStorefrontRequirementResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontRequirementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontRequirementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'missing': ((json['missing'] as Array<any>).map(GetStorefrontRequirementResponseDataMissingItemFromJSON)),
    'fix': json['fix'],
    'requirements': ((json['requirements'] as Array<any>).map(GetStorefrontRequirementResponseDataRequirementsFromJSON)),
  };
}

export function GetStorefrontRequirementResponseDataToJSON(value?: GetStorefrontRequirementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'missing': ((value.missing as Array<any>).map(GetStorefrontRequirementResponseDataMissingItemToJSON)),
    'fix': value.fix,
    'requirements': ((value.requirements as Array<any>).map(GetStorefrontRequirementResponseDataRequirementsToJSON)),
  };
}

