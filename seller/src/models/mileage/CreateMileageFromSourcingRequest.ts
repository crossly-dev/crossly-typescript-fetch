import { exists, mapValues } from '../../runtime.ts';
export interface CreateMileageFromSourcingRequest {
  /**
   * Receipt refs (`log:<loggedAt>`) to suggest trips for; omitted = the newest SUGGESTION_WINDOW receipts.
   */
  sourcingLogRefs?: Array<string>;
}

export function CreateMileageFromSourcingRequestFromJSON(json: any): CreateMileageFromSourcingRequest {
  return CreateMileageFromSourcingRequestFromJSONTyped(json, false);
}

export function CreateMileageFromSourcingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageFromSourcingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sourcingLogRefs': !exists(json, 'sourcingLogRefs') ? undefined : json['sourcingLogRefs'],
  };
}

export function CreateMileageFromSourcingRequestToJSON(value?: CreateMileageFromSourcingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sourcingLogRefs': value.sourcingLogRefs,
  };
}

