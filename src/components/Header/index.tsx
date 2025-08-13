import React, { useState, useEffect, useRef } from "react";
import SpotifyLogo from "assets/images/spotify-placeholder.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "store";
import { AppDispatch } from "store/index";
import { searchSongs } from "features/search/search.thunk";
import { fetchPlaylists } from "features/playlists/playlists.thunk";
import { addTrackToPlaylist } from "features/playlist/playlist.thunk";
import { logoutThunk } from "features/auth/auth.thunk";
import { IPlaylist } from "shared/types/playlist.dto";

const Header = () => {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeSongId, setActiveSongId] = useState<string | null>(null);

  const dispatch = useDispatch<AppDispatch>();

  const playlist: IPlaylist = useSelector(
    (state: RootState) => state.playlist.playlist,
  );

  const songs = useSelector((state: RootState) => state.search.songs);
  const loading: boolean = useSelector(
    (state: RootState) => state.search.loading,
  );
  const { playlists } = useSelector((state: RootState) => state.playlists);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchPlaylists(navigate));
  }, [dispatch, navigate]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (query.trim()) {
      dispatch(searchSongs(query.trim()));
      setShowDropdown(true);
    }
  };

  const handleAddToPlaylist = (listId: string, songId: string) => {
    const currentPlaylist = playlist ? playlist._id : "";

    const activeSong = songs.find((song) => song.id === activeSongId);
    if (activeSong) {
      dispatch(
        addTrackToPlaylist({
          playlistId: listId,
          song: {
            id: activeSong.id,
            name: activeSong.name,
            // The position is set accordingly in the backend.
            // 0 is sent as a dummy value.
            position: 0,
            artist: activeSong.artist,
            album: activeSong.album,
            duration: activeSong.duration,
          },
          currentListId: currentPlaylist,}
        ),
      );
    }

    setActiveSongId(null);
    setShowDropdown(false);
  };

  const handleOnLogout = () => {
    dispatch(logoutThunk(navigate));
    // navigate("/");
  };

  return (
    <header className="w-full flex items-center justify-between px-6 py-4 bg-zinc-900 text-white shadow">
      <div className="flex items-center gap-2">
        <img src={SpotifyLogo} alt="Spotify Logo" className="w-8 h-8" />
        <span className="text-xl font-bold tracking-wide">Spotify</span>
      </div>

      <div className="relative w-96" ref={dropdownRef}>
        <div className="flex items-center bg-zinc-800 rounded-full px-4 py-2 shadow-md">
          <input
            type="text"
            placeholder="Search for songs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearch();
              }
            }}
            className="bg-transparent outline-none w-full text-sm placeholder-gray-400 text-white"
            onFocus={() => {
              if (songs.length > 0) setShowDropdown(true);
            }}
          />
        </div>

        {showDropdown && songs.length > 0 && (
          <div className="absolute z-50 top-full mt-2 w-full bg-zinc-800 border border-zinc-700 rounded shadow-lg max-h-64 overflow-y-auto">
            {songs.map((song: any) => (
              <div
                key={song.id}
                className="flex flex-col border-b border-zinc-700"
              >
                <div
                  className="flex items-center justify-between px-4 py-2 hover:bg-zinc-700 cursor-pointer"
                  onClick={() =>
                    setActiveSongId(song.id === activeSongId ? null : song.id)
                  }
                >
                  <span className="text-sm text-white truncate">
                    {song.name}
                  </span>
                  <div className="text-lg text-white">+</div>
                </div>

                {/* Playlist list (nested) */}
                {activeSongId === song.id && playlists.length > 0 && (
                  <div className="ml-4 mb-2 mt-1">
                    {playlists.map((playlist: any) => (
                      <div
                        key={playlist._id}
                        className="text-sm text-gray-300 px-3 py-1 rounded hover:bg-zinc-700 cursor-pointer"
                        onClick={() =>
                          handleAddToPlaylist(playlist._id, song.id)
                        }
                      >
                        ➤ {` ${playlist.name}`}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {loading && (
          <div className="absolute top-full mt-2 w-full bg-zinc-800 p-2 text-sm text-gray-300">
            Searching...
          </div>
        )}
      </div>

      <nav className="flex gap-6 text-sm font-medium">
        <Link to="/" className="hover:text-green-400 transition">
          Go to Playlists
        </Link>
        <button
          onClick={handleOnLogout}
          className="hover:text-green-400 transition"
        >
          Log out
        </button>
      </nav>
    </header>
  );
};

export default Header;
