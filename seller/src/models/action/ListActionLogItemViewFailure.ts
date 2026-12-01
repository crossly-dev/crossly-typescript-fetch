import { exists, mapValues } from '../../runtime.ts';
import {
  ListActionLogItemViewFailureCta,
  ListActionLogItemViewFailureCtaFromJSON,
  ListActionLogItemViewFailureCtaFromJSONTyped,
  ListActionLogItemViewFailureCtaToJSON,
} from './ListActionLogItemViewFailureCta.ts';

export interface ListActionLogItemViewFailure {
  headline: string;
  advice?: string | null;
  cta?: ListActionLogItemViewFailureCta | null;
}

export function ListActionLogItemViewFailureFromJSON(json: any): ListActionLogItemViewFailure {
  return ListActionLogItemViewFailureFromJSONTyped(json, false);
}

export function ListActionLogItemViewFailureFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewFailure {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'headline': json['headline'],
    'advice': !exists(json, 'advice') ? undefined : json['advice'],
    'cta': !exists(json, 'cta') ? undefined : ListActionLogItemViewFailureCtaFromJSON(json['cta']),
  };
}

export function ListActionLogItemViewFailureToJSON(value?: ListActionLogItemViewFailure | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'headline': value.headline,
    'advice': value.advice,
    'cta': ListActionLogItemViewFailureCtaToJSON(value.cta),
  };
}

