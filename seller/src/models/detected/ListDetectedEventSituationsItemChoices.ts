import { exists, mapValues } from '../../runtime.ts';
import {
  ListDetectedEventSituationsItemChoicesBody,
  ListDetectedEventSituationsItemChoicesBodyFromJSON,
  ListDetectedEventSituationsItemChoicesBodyFromJSONTyped,
  ListDetectedEventSituationsItemChoicesBodyToJSON,
} from './ListDetectedEventSituationsItemChoicesBody.ts';

export interface ListDetectedEventSituationsItemChoices {
  id: string;
  label: string;
  description: string;
  recommended: boolean;
  body: ListDetectedEventSituationsItemChoicesBody;
}

export function ListDetectedEventSituationsItemChoicesFromJSON(json: any): ListDetectedEventSituationsItemChoices {
  return ListDetectedEventSituationsItemChoicesFromJSONTyped(json, false);
}

export function ListDetectedEventSituationsItemChoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventSituationsItemChoices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'description': json['description'],
    'recommended': json['recommended'],
    'body': ListDetectedEventSituationsItemChoicesBodyFromJSON(json['body']),
  };
}

export function ListDetectedEventSituationsItemChoicesToJSON(value?: ListDetectedEventSituationsItemChoices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'description': value.description,
    'recommended': value.recommended,
    'body': ListDetectedEventSituationsItemChoicesBodyToJSON(value.body),
  };
}

