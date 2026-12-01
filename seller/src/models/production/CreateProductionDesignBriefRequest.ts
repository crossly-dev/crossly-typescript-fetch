import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionDesignBriefRequestBox,
  CreateProductionDesignBriefRequestBoxFromJSON,
  CreateProductionDesignBriefRequestBoxFromJSONTyped,
  CreateProductionDesignBriefRequestBoxToJSON,
} from './CreateProductionDesignBriefRequestBox.ts';

export interface CreateProductionDesignBriefRequest {
  materials?: string | null;
  finish?: string | null;
  colorway?: string | null;
  packaging?: string | null;
  dimensions?: string | null;
  notes?: string | null;
  referenceImageUrls?: Array<string>;
  box?: CreateProductionDesignBriefRequestBox | null;
}

export function CreateProductionDesignBriefRequestFromJSON(json: any): CreateProductionDesignBriefRequest {
  return CreateProductionDesignBriefRequestFromJSONTyped(json, false);
}

export function CreateProductionDesignBriefRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignBriefRequest {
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
    'box': !exists(json, 'box') ? undefined : CreateProductionDesignBriefRequestBoxFromJSON(json['box']),
  };
}

export function CreateProductionDesignBriefRequestToJSON(value?: CreateProductionDesignBriefRequest | null): any {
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
    'box': CreateProductionDesignBriefRequestBoxToJSON(value.box),
  };
}

