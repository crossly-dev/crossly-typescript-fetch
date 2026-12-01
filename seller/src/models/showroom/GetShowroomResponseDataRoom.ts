import { GetShowroomResponseDataRoomProps, GetShowroomResponseDataRoomPropsFromJSON, GetShowroomResponseDataRoomPropsToJSON } from './GetShowroomResponseDataRoomProps.ts';
import { UpdateShowroom2ResponseDataRoomLook, UpdateShowroom2ResponseDataRoomLookFromJSON, UpdateShowroom2ResponseDataRoomLookToJSON } from '../showroom2/UpdateShowroom2ResponseDataRoomLook.ts';
export interface GetShowroomResponseDataRoom {
	name: string;
	size: GetShowroomResponseDataRoomSizeEnum;
	ceiling: number;
	look: UpdateShowroom2ResponseDataRoomLook;
	props: Array<GetShowroomResponseDataRoomProps>;
}
export enum GetShowroomResponseDataRoomSizeEnum {
	Auto = 'auto',
	Compact = 'compact',
	Standard = 'standard',
	Large = 'large',
	Flagship = 'flagship'
}
export function GetShowroomResponseDataRoomFromJSON(json: any): GetShowroomResponseDataRoom {
	return GetShowroomResponseDataRoomFromJSONTyped(json, false);
}
export function GetShowroomResponseDataRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomResponseDataRoom {
	if (json == null) return json;
	return {
		'name': json['name'],
		'size': json['size'],
		'ceiling': json['ceiling'],
		'look': UpdateShowroom2ResponseDataRoomLookFromJSON(json['look']),
		'props': ((json['props'] as Array<any>).map(GetShowroomResponseDataRoomPropsFromJSON)),
	};
}
export function GetShowroomResponseDataRoomToJSON(value?: GetShowroomResponseDataRoom | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'size': value.size,
		'ceiling': value.ceiling,
		'look': UpdateShowroom2ResponseDataRoomLookToJSON(value.look),
		'props': ((value.props as Array<any>).map(GetShowroomResponseDataRoomPropsToJSON)),
	};
}
