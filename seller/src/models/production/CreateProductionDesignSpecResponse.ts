import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionDesignSpecResponsePrefs,
  CreateProductionDesignSpecResponsePrefsFromJSON,
  CreateProductionDesignSpecResponsePrefsFromJSONTyped,
  CreateProductionDesignSpecResponsePrefsToJSON,
} from './CreateProductionDesignSpecResponsePrefs.ts';

export interface CreateProductionDesignSpecResponse {
  prefs: CreateProductionDesignSpecResponsePrefs;
}

export function CreateProductionDesignSpecResponseFromJSON(json: any): CreateProductionDesignSpecResponse {
  return CreateProductionDesignSpecResponseFromJSONTyped(json, false);
}

export function CreateProductionDesignSpecResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignSpecResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'prefs': CreateProductionDesignSpecResponsePrefsFromJSON(json['prefs']),
  };
}

export function CreateProductionDesignSpecResponseToJSON(value?: CreateProductionDesignSpecResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'prefs': CreateProductionDesignSpecResponsePrefsToJSON(value.prefs),
  };
}

