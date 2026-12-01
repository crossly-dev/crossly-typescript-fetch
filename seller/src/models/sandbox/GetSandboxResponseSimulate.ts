import { exists, mapValues } from '../../runtime.ts';
import {
  GetSandboxResponseSimulateValuesItem,
  GetSandboxResponseSimulateValuesItemFromJSON,
  GetSandboxResponseSimulateValuesItemFromJSONTyped,
  GetSandboxResponseSimulateValuesItemToJSON,
} from './GetSandboxResponseSimulateValuesItem.ts';

export interface GetSandboxResponseSimulate {
  header: string;
  values: Array<GetSandboxResponseSimulateValuesItem>;
}

export function GetSandboxResponseSimulateFromJSON(json: any): GetSandboxResponseSimulate {
  return GetSandboxResponseSimulateFromJSONTyped(json, false);
}

export function GetSandboxResponseSimulateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSandboxResponseSimulate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'header': json['header'],
    'values': ((json['values'] as Array<any>).map(GetSandboxResponseSimulateValuesItemFromJSON)),
  };
}

export function GetSandboxResponseSimulateToJSON(value?: GetSandboxResponseSimulate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'header': value.header,
    'values': ((value.values as Array<any>).map(GetSandboxResponseSimulateValuesItemToJSON)),
  };
}

