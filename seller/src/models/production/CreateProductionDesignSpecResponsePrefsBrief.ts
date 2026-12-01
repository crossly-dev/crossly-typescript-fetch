import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionDesignSpecResponsePrefsBriefBox,
  CreateProductionDesignSpecResponsePrefsBriefBoxFromJSON,
  CreateProductionDesignSpecResponsePrefsBriefBoxFromJSONTyped,
  CreateProductionDesignSpecResponsePrefsBriefBoxToJSON,
} from './CreateProductionDesignSpecResponsePrefsBriefBox.ts';

export interface CreateProductionDesignSpecResponsePrefsBrief {
  materials?: string | null;
  finish?: string | null;
  colorway?: string | null;
  /**
   * Free-text packaging note (kept for back-compat; prefer `box` for detail).
   */
  packaging?: string | null;
  dimensions?: string | null;
  notes?: string | null;
  referenceImageUrls?: Array<string> | null;
  box?: CreateProductionDesignSpecResponsePrefsBriefBox | null;
}

export function CreateProductionDesignSpecResponsePrefsBriefFromJSON(json: any): CreateProductionDesignSpecResponsePrefsBrief {
  return CreateProductionDesignSpecResponsePrefsBriefFromJSONTyped(json, false);
}

export function CreateProductionDesignSpecResponsePrefsBriefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignSpecResponsePrefsBrief {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'materials': !exists(json, 'materials') ? undefined : json['materials'],
    'finish': !exists(json, 'finish') ? undefined : json['finish'],
    'colorway': !exists(json, 'colorway') ? undefined : json['colorway'],
    'packaging': !exists(json, 'packaging') ? undefined : json['packaging'],
    'dimensions': !exists(json, 'dimensions') ? undefined : json['dimensions'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'referenceImageUrls': !exists(json, 'referenceImageUrls') ? undefined : json['referenceImageUrls'],
    'box': !exists(json, 'box') ? undefined : CreateProductionDesignSpecResponsePrefsBriefBoxFromJSON(json['box']),
  };
}

export function CreateProductionDesignSpecResponsePrefsBriefToJSON(value?: CreateProductionDesignSpecResponsePrefsBrief | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'materials': value.materials,
    'finish': value.finish,
    'colorway': value.colorway,
    'packaging': value.packaging,
    'dimensions': value.dimensions,
    'notes': value.notes,
    'referenceImageUrls': value.referenceImageUrls,
    'box': CreateProductionDesignSpecResponsePrefsBriefBoxToJSON(value.box),
  };
}

