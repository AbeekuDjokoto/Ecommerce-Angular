export type User = {
  name?: any;
  id: string;
  email: string;
  password?: string;
  imageUrl: string;
};

export type SignUpParams = {
  name: string;
  email: string;
  password: string;
  imageUrl: string;
  checkout?: boolean;
  dialogId: string;
};

export type SignInParams = Omit<SignUpParams, 'name'>;
