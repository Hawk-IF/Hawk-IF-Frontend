export type GroupDetaislAuthDTO = {
  name: string;
};

export type UserSimpleDetailsAuthDTO = {
  name: string;
  photo_url: string | null;
  groups: GroupDetaislAuthDTO[];
};

export type UserDetailsAuthDTO = UserSimpleDetailsAuthDTO & {
  id: string;
  registration: string | null;
  email: string;
  campus_id: string;
  groups: GroupDetaislAuthDTO[];
};
