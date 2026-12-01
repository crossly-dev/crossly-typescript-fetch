import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorCreationSubmitResponseData {
  ref: string;
  format: CreateCreatorCreationSubmitResponseDataFormatEnum;
  id: string;
}

export enum CreateCreatorCreationSubmitResponseDataFormatEnum {
  Wearable = 'wearable',
  Model = 'model',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card',
  ClassicGame = 'classic_game',
  CardGame = 'card_game'
}

export function CreateCreatorCreationSubmitResponseDataFromJSON(json: any): CreateCreatorCreationSubmitResponseData {
  return CreateCreatorCreationSubmitResponseDataFromJSONTyped(json, false);
}

export function CreateCreatorCreationSubmitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCreationSubmitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'format': json['format'],
    'id': json['id'],
  };
}

export function CreateCreatorCreationSubmitResponseDataToJSON(value?: CreateCreatorCreationSubmitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'format': value.format,
    'id': value.id,
  };
}

