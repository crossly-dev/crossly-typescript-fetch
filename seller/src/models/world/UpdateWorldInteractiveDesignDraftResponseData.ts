import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldInteractiveDesignResponseDataValidation,
  GetWorldInteractiveDesignResponseDataValidationFromJSON,
  GetWorldInteractiveDesignResponseDataValidationFromJSONTyped,
  GetWorldInteractiveDesignResponseDataValidationToJSON,
} from './GetWorldInteractiveDesignResponseDataValidation.ts';

export interface UpdateWorldInteractiveDesignDraftResponseData {
  validation: GetWorldInteractiveDesignResponseDataValidation;
  savedAt: Date;
}

export function UpdateWorldInteractiveDesignDraftResponseDataFromJSON(json: any): UpdateWorldInteractiveDesignDraftResponseData {
  return UpdateWorldInteractiveDesignDraftResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldInteractiveDesignDraftResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldInteractiveDesignDraftResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'validation': GetWorldInteractiveDesignResponseDataValidationFromJSON(json['validation']),
    'savedAt': (new Date(json['savedAt'])),
  };
}

export function UpdateWorldInteractiveDesignDraftResponseDataToJSON(value?: UpdateWorldInteractiveDesignDraftResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'validation': GetWorldInteractiveDesignResponseDataValidationToJSON(value.validation),
    'savedAt': (value.savedAt.toISOString()),
  };
}

