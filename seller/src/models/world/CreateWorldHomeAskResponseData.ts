import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldHomeAskResponseData {
  sent: CreateWorldHomeAskResponseDataSentEnum;
}

export enum CreateWorldHomeAskResponseDataSentEnum {
  Message = 'message',
  Notice = 'notice'
}

export function CreateWorldHomeAskResponseDataFromJSON(json: any): CreateWorldHomeAskResponseData {
  return CreateWorldHomeAskResponseDataFromJSONTyped(json, false);
}

export function CreateWorldHomeAskResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeAskResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sent': json['sent'],
  };
}

export function CreateWorldHomeAskResponseDataToJSON(value?: CreateWorldHomeAskResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sent': value.sent,
  };
}

