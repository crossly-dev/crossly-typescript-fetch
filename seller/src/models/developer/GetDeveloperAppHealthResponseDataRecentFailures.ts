import { exists, mapValues } from '../../runtime.ts';
export interface GetDeveloperAppHealthResponseDataRecentFailures {
  at: string;
  route: string;
  httpStatus: number;
  code: string;
  /**
   * True when you were the acting user: only then are message and correlation id shown.
   */
  yours: boolean;
  correlationId?: string | null;
  message?: string | null;
}

export function GetDeveloperAppHealthResponseDataRecentFailuresFromJSON(json: any): GetDeveloperAppHealthResponseDataRecentFailures {
  return GetDeveloperAppHealthResponseDataRecentFailuresFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataRecentFailuresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataRecentFailures {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'route': json['route'],
    'httpStatus': json['httpStatus'],
    'code': json['code'],
    'yours': json['yours'],
    'correlationId': !exists(json, 'correlationId') ? undefined : json['correlationId'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function GetDeveloperAppHealthResponseDataRecentFailuresToJSON(value?: GetDeveloperAppHealthResponseDataRecentFailures | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'route': value.route,
    'httpStatus': value.httpStatus,
    'code': value.code,
    'yours': value.yours,
    'correlationId': value.correlationId,
    'message': value.message,
  };
}

