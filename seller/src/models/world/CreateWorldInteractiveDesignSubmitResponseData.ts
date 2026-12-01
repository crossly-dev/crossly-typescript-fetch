import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveDesignSubmitResponseDataVersion,
  CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSON,
  CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSONTyped,
  CreateWorldInteractiveDesignSubmitResponseDataVersionToJSON,
} from './CreateWorldInteractiveDesignSubmitResponseDataVersion.ts';

export interface CreateWorldInteractiveDesignSubmitResponseData {
  version: CreateWorldInteractiveDesignSubmitResponseDataVersion;
  cosmeticId: string;
}

export function CreateWorldInteractiveDesignSubmitResponseDataFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponseData {
  return CreateWorldInteractiveDesignSubmitResponseDataFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignSubmitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSON(json['version']),
    'cosmeticId': json['cosmeticId'],
  };
}

export function CreateWorldInteractiveDesignSubmitResponseDataToJSON(value?: CreateWorldInteractiveDesignSubmitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': CreateWorldInteractiveDesignSubmitResponseDataVersionToJSON(value.version),
    'cosmeticId': value.cosmeticId,
  };
}

