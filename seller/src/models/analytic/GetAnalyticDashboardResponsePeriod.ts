import { exists, mapValues } from '../../runtime.ts';
import {
  FromTo,
  FromToFromJSON,
  FromToFromJSONTyped,
  FromToToJSON,
} from '../common/FromTo.ts';

/**
 * The resolved period (new): from/to/tz the numbers above cover.
 */
export interface GetAnalyticDashboardResponsePeriod {
  from: string;
  to: string;
  tz: string;
  compare?: FromTo | null;
}

export function GetAnalyticDashboardResponsePeriodFromJSON(json: any): GetAnalyticDashboardResponsePeriod {
  return GetAnalyticDashboardResponsePeriodFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponsePeriodFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponsePeriod {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
    'tz': json['tz'],
    'compare': !exists(json, 'compare') ? undefined : FromToFromJSON(json['compare']),
  };
}

export function GetAnalyticDashboardResponsePeriodToJSON(value?: GetAnalyticDashboardResponsePeriod | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'tz': value.tz,
    'compare': FromToToJSON(value.compare),
  };
}

