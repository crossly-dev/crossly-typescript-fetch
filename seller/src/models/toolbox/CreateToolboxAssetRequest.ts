import { exists, mapValues } from '../../runtime.ts';
import {
  CreateToolboxAssetRequestPayload,
  CreateToolboxAssetRequestPayloadFromJSON,
  CreateToolboxAssetRequestPayloadFromJSONTyped,
  CreateToolboxAssetRequestPayloadToJSON,
} from './CreateToolboxAssetRequestPayload.ts';

export interface CreateToolboxAssetRequest {
  kind: CreateToolboxAssetRequestKindEnum;
  name: string;
  payload: CreateToolboxAssetRequestPayload;
  description?: string;
  tags?: Array<string>;
  priceCents?: number;
  notes?: string;
  thumbnailUrl?: string | null;
}

export enum CreateToolboxAssetRequestKindEnum {
  Package = 'package',
  Image = 'image',
  Model = 'model',
  Script = 'script',
  Sound = 'sound',
  Animation = 'animation',
  Plugin = 'plugin'
}

export function CreateToolboxAssetRequestFromJSON(json: any): CreateToolboxAssetRequest {
  return CreateToolboxAssetRequestFromJSONTyped(json, false);
}

export function CreateToolboxAssetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'name': json['name'],
    'payload': CreateToolboxAssetRequestPayloadFromJSON(json['payload']),
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
  };
}

export function CreateToolboxAssetRequestToJSON(value?: CreateToolboxAssetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'name': value.name,
    'payload': CreateToolboxAssetRequestPayloadToJSON(value.payload),
    'description': value.description,
    'tags': value.tags,
    'priceCents': value.priceCents,
    'notes': value.notes,
    'thumbnailUrl': value.thumbnailUrl,
  };
}

