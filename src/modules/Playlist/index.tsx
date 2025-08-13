import React, { useEffect, useState, useRef } from "react";

import {
  getPlaylist,
  reArrangeSong,
  removeTrackFromPlaylist,
} from "features/playlist/playlist.thunk";
import { RootState } from "store";
import { AppDispatch } from "store/index";

import placeholder from "assets/images/playlist-placeholder.png";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { IPlaylist } from "shared/types/playlist.dto";
import { convertMsToReadable, sortByPosition, totalTime } from "shared/utils";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const playlist: IPlaylist = useSelector(
    (state: RootState) => state.playlist.playlist,
  );
  const loading: boolean = useSelector(
    (state: RootState) => state.playlists.loading,
  );
  const loadingSongs: boolean = useSelector(
    (state: RootState) => state.playlist.loadingSongs,
  );

  const navigate = useNavigate();

  const { playlistId } = useParams<{ playlistId: string }>();

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    dispatch(getPlaylist({ playlistId: playlistId ? playlistId : "", navigate: (path: string) => {}}) as unknown as AppDispatch);
  }, [dispatch, playlistId, navigate]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleRemoveSong = (songId: string) => {
    if (playlistId) {
      dispatch(removeTrackFromPlaylist({playlistId, songId, navigate}));
      setOpenMenuId(null);
    }
  };

  const handlePosition = (songId: string, position: number) => {
    if (playlistId && 0 < position && position <= playlist.songs.length) {
      dispatch(reArrangeSong({playlistId, songId, position: position, navigate}));
    }
    setOpenMenuId(null);
  };

  const reArrangedSongList = sortByPosition(playlist.songs);
  return (
    <div className="bg-gradient-to-b from-emerald-800 to-black min-h-screen text-white">
      {loading ? (
        <p className="text-white">Loading playlist...</p>
      ) : (
        <>
          <div className="flex items-center gap-6 p-8">
            <img
              src={placeholder}
              alt="Playlist Cover"
              className="w-44 h-44 shadow-lg"
            />
            <div className="max-h-full">
              <p className="uppercase text-sm font-semibold">Playlist</p>
              <h1 className="text-5xl font-bold mt-2">{playlist.name}</h1>
              <p className="text-sm text-gray-300 mt-2">
                {`${reArrangedSongList.length} songs • ${totalTime(reArrangedSongList)}`}
              </p>
            </div>
          </div>

          <div className="px-8">
            <button className="bg-green-500 hover:scale-105 transition transform rounded-full p-4 shadow-lg">
              Play
            </button>
          </div>

          <div className="mt-6 px-8">
            <div className="grid grid-cols-4 gap-4 text-gray-400 border-b border-gray-700 pb-2 text-sm uppercase font-semibold">
              <div>#</div>
              <div>Title</div>
              <div>Album</div>
              <div className="text-right">Duration</div>
            </div>

            <div className="mt-2">
              {loadingSongs ? (
                <p className="text-white">Loading tracks...</p>
              ) : (
                reArrangedSongList?.map((song, index) => (
                  <div
                    key={song.id}
                    className="grid grid-cols-4 gap-4 py-3 border-b border-gray-800 hover:bg-gray-800 rounded transition relative"
                  >
                    <div className="text-gray-400">{index + 1}</div>
                    <div>
                      <p className="font-medium text-white">{song.name}</p>
                      <p className="text-sm text-gray-400">{song.artist}</p>
                    </div>
                    <div className="text-gray-400">{song.album}</div>
                    <div className="flex justify-end items-center gap-2 text-gray-400 relative">
                      <span>{convertMsToReadable(song.duration)}</span>

                      {/* 3-dot menu */}
                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenuId((prev) =>
                              prev === song.id ? null : song.id,
                            )
                          }
                          className="p-1 hover:text-white"
                        >
                          ...
                        </button>

                        {openMenuId === song.id && (
                          <div
                            ref={menuRef}
                            // onClick={() => handleRemoveSong(song.id)}
                            className="absolute right-0 mt-2 bg-zinc-800 text-sm rounded shadow-lg border border-zinc-700 z-50"
                          >
                            <div
                              onClick={() =>
                                handlePosition(song.id, song.position - 1)
                              }
                              className="px-4 py-2 text-white hover:bg-zinc-700 w-full text-left cursor-pointer"
                            >
                              Move Up
                            </div>
                            <div
                              onClick={() =>
                                handlePosition(song.id, song.position + 1)
                              }
                              className="px-4 py-2 text-white hover:bg-zinc-700 w-full text-left cursor-pointer"
                            >
                              Move down
                            </div>
                            <div
                              onClick={() => handleRemoveSong(song.id)}
                              className="px-4 py-2 text-red-400 hover:bg-zinc-700 w-full text-left cursor-pointer"
                            >
                              Remove
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
