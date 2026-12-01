import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldInteractiveDesignResponseDataValidation,
  GetWorldInteractiveDesignResponseDataValidationFromJSON,
  GetWorldInteractiveDesignResponseDataValidationFromJSONTyped,
  GetWorldInteractiveDesignResponseDataValidationToJSON,
} from './GetWorldInteractiveDesignResponseDataValidation.ts';

export interface CreateWorldInteractiveDesignPreviewResponseData {
  socketPath: string;
  sandbox: string;
  validation: GetWorldInteractiveDesignResponseDataValidation;
  token: string;
  expiresAt: string;
}

export function CreateWorldInteractiveDesignPreviewResponseDataFromJSON(json: any): CreateWorldInteractiveDesignPreviewResponseData {
  return CreateWorldInteractiveDesignPreviewResponseDataFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'socketPath': json['socketPath'],
    'sandbox': json['sandbox'],
    'validation': GetWorldInteractiveDesignResponseDataValidationFromJSON(json['validation']),
    'token': json['token'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateWorldInteractiveDesignPreviewResponseDataToJSON(value?: CreateWorldInteractiveDesignPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'socketPath': value.socketPath,
    'sandbox': value.sandbox,
    'validation': GetWorldInteractiveDesignResponseDataValidationToJSON(value.validation),
    'token': value.token,
    'expiresAt': value.expiresAt,
  };
}

