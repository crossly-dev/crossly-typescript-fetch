import { exists, mapValues } from '../../runtime.ts';
import {
  CreateToolboxAssetUseResponseDataCredits,
  CreateToolboxAssetUseResponseDataCreditsFromJSON,
  CreateToolboxAssetUseResponseDataCreditsFromJSONTyped,
  CreateToolboxAssetUseResponseDataCreditsToJSON,
} from '../toolbox/CreateToolboxAssetUseResponseDataCredits.ts';

export interface CreateWorldExperiencePlaceStudioInsertAssetResponseData {
  version: number;
  credits: Array<CreateToolboxAssetUseResponseDataCredits>;
  seq?: number | null;
  paths: Array<string>;
}

export function CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSON(json: any): CreateWorldExperiencePlaceStudioInsertAssetResponseData {
  return CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioInsertAssetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'credits': ((json['credits'] as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsFromJSON)),
    'seq': !exists(json, 'seq') ? undefined : json['seq'],
    'paths': json['paths'],
  };
}

export function CreateWorldExperiencePlaceStudioInsertAssetResponseDataToJSON(value?: CreateWorldExperiencePlaceStudioInsertAssetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'credits': ((value.credits as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsToJSON)),
    'seq': value.seq,
    'paths': value.paths,
  };
}

