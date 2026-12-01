import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupGenerateRequestOptions,
  CreateVariationGroupGenerateRequestOptionsFromJSON,
  CreateVariationGroupGenerateRequestOptionsFromJSONTyped,
  CreateVariationGroupGenerateRequestOptionsToJSON,
} from './CreateVariationGroupGenerateRequestOptions.ts';

export interface CreateVariationGroupGenerateRequest {
  sourceListingId: string;
  axisName: string;
  sourceValue: string;
  options: Array<CreateVariationGroupGenerateRequestOptions>;
}

export function CreateVariationGroupGenerateRequestFromJSON(json: any): CreateVariationGroupGenerateRequest {
  return CreateVariationGroupGenerateRequestFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sourceListingId': json['sourceListingId'],
    'axisName': json['axisName'],
    'sourceValue': json['sourceValue'],
    'options': ((json['options'] as Array<any>).map(CreateVariationGroupGenerateRequestOptionsFromJSON)),
  };
}

export function CreateVariationGroupGenerateRequestToJSON(value?: CreateVariationGroupGenerateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sourceListingId': value.sourceListingId,
    'axisName': value.axisName,
    'sourceValue': value.sourceValue,
    'options': ((value.options as Array<any>).map(CreateVariationGroupGenerateRequestOptionsToJSON)),
  };
}

