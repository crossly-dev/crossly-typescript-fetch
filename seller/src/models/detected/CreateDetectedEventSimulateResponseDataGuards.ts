import { exists, mapValues } from '../../runtime.ts';
import {
  ListDetectedEventEventsItemGuards,
  ListDetectedEventEventsItemGuardsFromJSON,
  ListDetectedEventEventsItemGuardsFromJSONTyped,
  ListDetectedEventEventsItemGuardsToJSON,
} from './ListDetectedEventEventsItemGuards.ts';

export interface CreateDetectedEventSimulateResponseDataGuards {
  actions: Array<any>;
  notes: Array<ListDetectedEventEventsItemGuards>;
}

export function CreateDetectedEventSimulateResponseDataGuardsFromJSON(json: any): CreateDetectedEventSimulateResponseDataGuards {
  return CreateDetectedEventSimulateResponseDataGuardsFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateResponseDataGuardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseDataGuards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'actions': json['actions'],
    'notes': ((json['notes'] as Array<any>).map(ListDetectedEventEventsItemGuardsFromJSON)),
  };
}

export function CreateDetectedEventSimulateResponseDataGuardsToJSON(value?: CreateDetectedEventSimulateResponseDataGuards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'actions': value.actions,
    'notes': ((value.notes as Array<any>).map(ListDetectedEventEventsItemGuardsToJSON)),
  };
}

