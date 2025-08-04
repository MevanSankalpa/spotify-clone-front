import { ISong } from "./types/playlist.dto";

// Convert time in ms to  the format min:sec
export function convertMsToReadable(ms: number) {
  const TotalSeconds = ms / 1000;
  const minutes = Math.floor(TotalSeconds / 60);
  const seconds = Math.floor(TotalSeconds % 60);

  return `${minutes}:${seconds < 10 ? 0 : ""}${seconds}`;
}

// Format a string when there are ".
export function convertStrToValidStr(str: string) {
  return str.replace(/"/g, '\\"');
}

// Arrange songs in ascending order according to its position
export function sortByPosition(arr: ISong[]) {
  return [...arr].sort((a, b) => a.possition - b.possition);
}

// Calculate the total time of songs and convert it to the readable format
export function totalTime(songs: ISong[]) {
  const total = songs.reduce((totalTime, song) => totalTime + song.duration, 0);

  const totalmins = total / 60000;
  const hours = Math.floor(totalmins / 60);
  const minutes = Math.floor(totalmins % 60);

  return `${hours} hr ${minutes} min`;
}

export function setCookie(
  name: string,
  value: string,
  age: number = 36000,
  path: string = "/",
  samesite: "lax" | "strict" | "none" = "strict",
): void {
  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)};`;
  cookieString += ` path=${path};`;
  cookieString += ` max-age=${age};`;
  cookieString += ` SameSite=${samesite};`;
  cookieString += " secure";

  document.cookie = cookieString;
}

export function getCookie(name: string) {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
}

export function removeCookie(name: string, path: string = "/") {
  document.cookie = `${encodeURIComponent(name)}=; path=${path}; max-age=0;`;
}
