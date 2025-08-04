export interface IImage {
  url: string;
  width: number;
  height: number;
}

export interface ISong {
  id: string;
  name: string;
  possition: number;
  artist: string;
  album: string;
  duration: number;
  // images: IImage[] | undefined;
}

export interface IPlaylist {
  _id: string;
  name: string;
  description: string;
  songs: ISong[];
}
