import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventSimulateImpactResponseDataItemsBefore,
  CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON,
  CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSONTyped,
  CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON,
} from './CreateDetectedEventSimulateImpactResponseDataItemsBefore.ts';
import {
  CreateDetectedEventSimulateImpactResponseDataItemsRecorded,
  CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSON,
  CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSONTyped,
  CreateDetectedEventSimulateImpactResponseDataItemsRecordedToJSON,
} from './CreateDetectedEventSimulateImpactResponseDataItemsRecorded.ts';

export interface CreateDetectedEventSimulateImpactResponseDataItems {
  eventId: string;
  kind: string;
  platform: string;
  title?: string | null;
  createdAt: string;
  recorded: CreateDetectedEventSimulateImpactResponseDataItemsRecorded;
  before: CreateDetectedEventSimulateImpactResponseDataItemsBefore;
  after: CreateDetectedEventSimulateImpactResponseDataItemsBefore;
  changed: boolean;
}

export function CreateDetectedEventSimulateImpactResponseDataItemsFromJSON(json: any): CreateDetectedEventSimulateImpactResponseDataItems {
  return CreateDetectedEventSimulateImpactResponseDataItemsFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateImpactResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eventId': json['eventId'],
    'kind': json['kind'],
    'platform': json['platform'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'createdAt': json['createdAt'],
    'recorded': CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSON(json['recorded']),
    'before': CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON(json['before']),
    'after': CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON(json['after']),
    'changed': json['changed'],
  };
}

export function CreateDetectedEventSimulateImpactResponseDataItemsToJSON(value?: CreateDetectedEventSimulateImpactResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eventId': value.eventId,
    'kind': value.kind,
    'platform': value.platform,
    'title': value.title,
    'createdAt': value.createdAt,
    'recorded': CreateDetectedEventSimulateImpactResponseDataItemsRecordedToJSON(value.recorded),
    'before': CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON(value.before),
    'after': CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON(value.after),
    'changed': value.changed,
  };
}

