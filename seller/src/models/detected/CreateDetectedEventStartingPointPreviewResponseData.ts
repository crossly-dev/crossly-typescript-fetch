import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventStartingPointPreviewResponseDataChanges,
  CreateDetectedEventStartingPointPreviewResponseDataChangesFromJSON,
  CreateDetectedEventStartingPointPreviewResponseDataChangesFromJSONTyped,
  CreateDetectedEventStartingPointPreviewResponseDataChangesToJSON,
} from './CreateDetectedEventStartingPointPreviewResponseDataChanges.ts';

export interface CreateDetectedEventStartingPointPreviewResponseData {
  startingPoint: CreateDetectedEventStartingPointPreviewResponseDataStartingPointEnum;
  changes: Array<CreateDetectedEventStartingPointPreviewResponseDataChanges>;
}

export enum CreateDetectedEventStartingPointPreviewResponseDataStartingPointEnum {
  HandsOn = 'hands_on',
  Balanced = 'balanced',
  HandsOff = 'hands_off'
}

export function CreateDetectedEventStartingPointPreviewResponseDataFromJSON(json: any): CreateDetectedEventStartingPointPreviewResponseData {
  return CreateDetectedEventStartingPointPreviewResponseDataFromJSONTyped(json, false);
}

export function CreateDetectedEventStartingPointPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventStartingPointPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startingPoint': json['startingPoint'],
    'changes': ((json['changes'] as Array<any>).map(CreateDetectedEventStartingPointPreviewResponseDataChangesFromJSON)),
  };
}

export function CreateDetectedEventStartingPointPreviewResponseDataToJSON(value?: CreateDetectedEventStartingPointPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startingPoint': value.startingPoint,
    'changes': ((value.changes as Array<any>).map(CreateDetectedEventStartingPointPreviewResponseDataChangesToJSON)),
  };
}

