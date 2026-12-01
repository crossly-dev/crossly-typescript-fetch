import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventSimulateImpactResponseDataItems,
  CreateDetectedEventSimulateImpactResponseDataItemsFromJSON,
  CreateDetectedEventSimulateImpactResponseDataItemsFromJSONTyped,
  CreateDetectedEventSimulateImpactResponseDataItemsToJSON,
} from './CreateDetectedEventSimulateImpactResponseDataItems.ts';

export interface CreateDetectedEventSimulateImpactResponseData {
  since: string;
  scanned: number;
  changed: number;
  /**
   * More events exist in the window than were scanned.
   */
  truncated: boolean;
  items: Array<CreateDetectedEventSimulateImpactResponseDataItems>;
}

export function CreateDetectedEventSimulateImpactResponseDataFromJSON(json: any): CreateDetectedEventSimulateImpactResponseData {
  return CreateDetectedEventSimulateImpactResponseDataFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateImpactResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'since': json['since'],
    'scanned': json['scanned'],
    'changed': json['changed'],
    'truncated': json['truncated'],
    'items': ((json['items'] as Array<any>).map(CreateDetectedEventSimulateImpactResponseDataItemsFromJSON)),
  };
}

export function CreateDetectedEventSimulateImpactResponseDataToJSON(value?: CreateDetectedEventSimulateImpactResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'since': value.since,
    'scanned': value.scanned,
    'changed': value.changed,
    'truncated': value.truncated,
    'items': ((value.items as Array<any>).map(CreateDetectedEventSimulateImpactResponseDataItemsToJSON)),
  };
}

