export interface IImage {
  url: string;
  width: number;
  height: number;
}

export interface ISong {
  id: string;
  name: string;
  images: IImage[];
}

export interface IPlaylist {
  _id: number;
  name: string;
  songs: ISong[];
}
