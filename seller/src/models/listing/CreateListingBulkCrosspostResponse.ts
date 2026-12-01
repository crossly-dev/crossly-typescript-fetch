import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkCrosspostResponseRefused,
  CreateListingBulkCrosspostResponseRefusedFromJSON,
  CreateListingBulkCrosspostResponseRefusedFromJSONTyped,
  CreateListingBulkCrosspostResponseRefusedToJSON,
} from './CreateListingBulkCrosspostResponseRefused.ts';
import {
  CreateListingBulkCrosspostResponseSchedule,
  CreateListingBulkCrosspostResponseScheduleFromJSON,
  CreateListingBulkCrosspostResponseScheduleFromJSONTyped,
  CreateListingBulkCrosspostResponseScheduleToJSON,
} from './CreateListingBulkCrosspostResponseSchedule.ts';

export interface CreateListingBulkCrosspostResponse {
  refused?: CreateListingBulkCrosspostResponseRefused | null;
  schedule?: CreateListingBulkCrosspostResponseSchedule | null;
  message: string;
  bulkJobId?: string | null;
}

export function CreateListingBulkCrosspostResponseFromJSON(json: any): CreateListingBulkCrosspostResponse {
  return CreateListingBulkCrosspostResponseFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refused': !exists(json, 'refused') ? undefined : CreateListingBulkCrosspostResponseRefusedFromJSON(json['refused']),
    'schedule': !exists(json, 'schedule') ? undefined : CreateListingBulkCrosspostResponseScheduleFromJSON(json['schedule']),
    'message': json['message'],
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
  };
}

export function CreateListingBulkCrosspostResponseToJSON(value?: CreateListingBulkCrosspostResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refused': CreateListingBulkCrosspostResponseRefusedToJSON(value.refused),
    'schedule': CreateListingBulkCrosspostResponseScheduleToJSON(value.schedule),
    'message': value.message,
    'bulkJobId': value.bulkJobId,
  };
}

