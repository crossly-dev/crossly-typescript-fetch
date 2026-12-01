import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldInteractiveDesignResponseDataValidationStats,
  GetWorldInteractiveDesignResponseDataValidationStatsFromJSON,
  GetWorldInteractiveDesignResponseDataValidationStatsFromJSONTyped,
  GetWorldInteractiveDesignResponseDataValidationStatsToJSON,
} from './GetWorldInteractiveDesignResponseDataValidationStats.ts';
import {
  LineMessage,
  LineMessageFromJSON,
  LineMessageFromJSONTyped,
  LineMessageToJSON,
} from '../common/LineMessage.ts';

export interface GetWorldInteractiveDesignResponseDataValidation {
  ok: boolean;
  errors: Array<LineMessage>;
  warnings: Array<LineMessage>;
  stats: GetWorldInteractiveDesignResponseDataValidationStats;
}

export function GetWorldInteractiveDesignResponseDataValidationFromJSON(json: any): GetWorldInteractiveDesignResponseDataValidation {
  return GetWorldInteractiveDesignResponseDataValidationFromJSONTyped(json, false);
}

export function GetWorldInteractiveDesignResponseDataValidationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseDataValidation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'errors': ((json['errors'] as Array<any>).map(LineMessageFromJSON)),
    'warnings': ((json['warnings'] as Array<any>).map(LineMessageFromJSON)),
    'stats': GetWorldInteractiveDesignResponseDataValidationStatsFromJSON(json['stats']),
  };
}

export function GetWorldInteractiveDesignResponseDataValidationToJSON(value?: GetWorldInteractiveDesignResponseDataValidation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'errors': ((value.errors as Array<any>).map(LineMessageToJSON)),
    'warnings': ((value.warnings as Array<any>).map(LineMessageToJSON)),
    'stats': GetWorldInteractiveDesignResponseDataValidationStatsToJSON(value.stats),
  };
}

