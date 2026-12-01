import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset,
  CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetFromJSON,
  CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetFromJSONTyped,
  CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetToJSON,
} from './CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset.ts';

export interface CreateWeb3RaribleDraftResponseTypedDataMessage {
  maker: string;
  makeAsset: CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset;
  taker: string;
  takeAsset: CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset;
  salt: string;
  start: string;
  end: string;
  dataType: string;
  data: string;
}

export function CreateWeb3RaribleDraftResponseTypedDataMessageFromJSON(json: any): CreateWeb3RaribleDraftResponseTypedDataMessage {
  return CreateWeb3RaribleDraftResponseTypedDataMessageFromJSONTyped(json, false);
}

export function CreateWeb3RaribleDraftResponseTypedDataMessageFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponseTypedDataMessage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maker': json['maker'],
    'makeAsset': CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetFromJSON(json['makeAsset']),
    'taker': json['taker'],
    'takeAsset': CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetFromJSON(json['takeAsset']),
    'salt': json['salt'],
    'start': json['start'],
    'end': json['end'],
    'dataType': json['dataType'],
    'data': json['data'],
  };
}

export function CreateWeb3RaribleDraftResponseTypedDataMessageToJSON(value?: CreateWeb3RaribleDraftResponseTypedDataMessage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maker': value.maker,
    'makeAsset': CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetToJSON(value.makeAsset),
    'taker': value.taker,
    'takeAsset': CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetToJSON(value.takeAsset),
    'salt': value.salt,
    'start': value.start,
    'end': value.end,
    'dataType': value.dataType,
    'data': value.data,
  };
}

