import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerScanSessionResponseCapturesIdentifier,
  GetBuyerScanSessionResponseCapturesIdentifierFromJSON,
  GetBuyerScanSessionResponseCapturesIdentifierFromJSONTyped,
  GetBuyerScanSessionResponseCapturesIdentifierToJSON,
} from './GetBuyerScanSessionResponseCapturesIdentifier.ts';

export interface GetBuyerScanSessionResponseCaptures {
  id: string;
  matchMethod: string;
  identifier?: GetBuyerScanSessionResponseCapturesIdentifier | null;
  verdict: string;
  displayLine?: string | null;
  savingCents?: number | null;
  createdAt: string;
}

export function GetBuyerScanSessionResponseCapturesFromJSON(json: any): GetBuyerScanSessionResponseCaptures {
  return GetBuyerScanSessionResponseCapturesFromJSONTyped(json, false);
}

export function GetBuyerScanSessionResponseCapturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerScanSessionResponseCaptures {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'matchMethod': json['matchMethod'],
    'identifier': !exists(json, 'identifier') ? undefined : GetBuyerScanSessionResponseCapturesIdentifierFromJSON(json['identifier']),
    'verdict': json['verdict'],
    'displayLine': !exists(json, 'displayLine') ? undefined : json['displayLine'],
    'savingCents': !exists(json, 'savingCents') ? undefined : json['savingCents'],
    'createdAt': json['createdAt'],
  };
}

export function GetBuyerScanSessionResponseCapturesToJSON(value?: GetBuyerScanSessionResponseCaptures | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'matchMethod': value.matchMethod,
    'identifier': GetBuyerScanSessionResponseCapturesIdentifierToJSON(value.identifier),
    'verdict': value.verdict,
    'displayLine': value.displayLine,
    'savingCents': value.savingCents,
    'createdAt': value.createdAt,
  };
}

