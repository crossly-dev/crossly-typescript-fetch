import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateAccountNotificationPreference2RequestDigest,
  UpdateAccountNotificationPreference2RequestDigestFromJSON,
  UpdateAccountNotificationPreference2RequestDigestFromJSONTyped,
  UpdateAccountNotificationPreference2RequestDigestToJSON,
} from './UpdateAccountNotificationPreference2RequestDigest.ts';
import {
  UpdateAccountNotificationPreference2RequestInheritItem,
  UpdateAccountNotificationPreference2RequestInheritItemFromJSON,
  UpdateAccountNotificationPreference2RequestInheritItemFromJSONTyped,
  UpdateAccountNotificationPreference2RequestInheritItemToJSON,
} from './UpdateAccountNotificationPreference2RequestInheritItem.ts';
import {
  UpdateAccountNotificationPreference2RequestQuietHours,
  UpdateAccountNotificationPreference2RequestQuietHoursFromJSON,
  UpdateAccountNotificationPreference2RequestQuietHoursFromJSONTyped,
  UpdateAccountNotificationPreference2RequestQuietHoursToJSON,
} from './UpdateAccountNotificationPreference2RequestQuietHours.ts';

export interface UpdateAccountNotificationPreference2Request {
  /**
   * The store whose override this edits; absent / null = your own schedule.
   */
  storefrontId?: string | null;
  quietHours?: UpdateAccountNotificationPreference2RequestQuietHours | null;
  digest?: UpdateAccountNotificationPreference2RequestDigest;
  /**
   * A store only: these parts follow your own schedule again.
   */
  inherit?: Array<UpdateAccountNotificationPreference2RequestInheritItem>;
}

export function UpdateAccountNotificationPreference2RequestFromJSON(json: any): UpdateAccountNotificationPreference2Request {
  return UpdateAccountNotificationPreference2RequestFromJSONTyped(json, false);
}

export function UpdateAccountNotificationPreference2RequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAccountNotificationPreference2Request {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'quietHours': !exists(json, 'quietHours') ? undefined : UpdateAccountNotificationPreference2RequestQuietHoursFromJSON(json['quietHours']),
    'digest': !exists(json, 'digest') ? undefined : UpdateAccountNotificationPreference2RequestDigestFromJSON(json['digest']),
    'inherit': !exists(json, 'inherit') ? undefined : ((json['inherit'] as Array<any>).map(UpdateAccountNotificationPreference2RequestInheritItemFromJSON)),
  };
}

export function UpdateAccountNotificationPreference2RequestToJSON(value?: UpdateAccountNotificationPreference2Request | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'quietHours': UpdateAccountNotificationPreference2RequestQuietHoursToJSON(value.quietHours),
    'digest': UpdateAccountNotificationPreference2RequestDigestToJSON(value.digest),
    'inherit': value.inherit === undefined ? undefined : ((value.inherit as Array<any>).map(UpdateAccountNotificationPreference2RequestInheritItemToJSON)),
  };
}

