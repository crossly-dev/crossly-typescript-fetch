import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldSpaceResponseDataEvents {
  id: string;
  title: string;
  kind: string;
  about?: string | null;
  startsAt: string;
  endsAt: string;
  cancelledAt?: string | null;
  going: number;
  youGoing: boolean;
  /**
   * For the host's loyalty club members only (Wave 4.10).
   */
  clubOnly: boolean;
}

export function GetWorldSpaceResponseDataEventsFromJSON(json: any): GetWorldSpaceResponseDataEvents {
  return GetWorldSpaceResponseDataEventsFromJSONTyped(json, false);
}

export function GetWorldSpaceResponseDataEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponseDataEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'kind': json['kind'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : json['cancelledAt'],
    'going': json['going'],
    'youGoing': json['youGoing'],
    'clubOnly': json['clubOnly'],
  };
}

export function GetWorldSpaceResponseDataEventsToJSON(value?: GetWorldSpaceResponseDataEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'kind': value.kind,
    'about': value.about,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'cancelledAt': value.cancelledAt,
    'going': value.going,
    'youGoing': value.youGoing,
    'clubOnly': value.clubOnly,
  };
}

