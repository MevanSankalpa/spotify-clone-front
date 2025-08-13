import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlaylists } from "features/playlists/playlists.thunk";
import { createPlaylist } from "features/playlist/playlist.thunk";
import { RootState } from "store";
import { AppDispatch } from "store/index";
import { Link, useNavigate } from "react-router-dom";
import { IPlaylist } from "shared/types/playlist.dto";

const PlaylistListPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const playlists: IPlaylist[] = useSelector((state: RootState) =>
    state.playlists.playlists ? state.playlists.playlists : [],
  );
  const loading: boolean = useSelector(
    (state: RootState) => state.playlists.loading,
  );
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    dispatch(fetchPlaylists(navigate));
  }, [dispatch, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    if (form.name.trim() && form.description.trim()) {
      dispatch(
        createPlaylist({playlist:{
          name: form.name.trim(),
          description: form.description.trim(),
        }, navigate}),
      );
      setForm({ name: "", description: "" });
      setShowModal(false);
    }
  };

  return (
    <div className="bg-zinc-900 min-h-screen text-white p-6 relative">
      <h1 className="text-2xl font-bold mb-6">Your Playlists</h1>

      {loading ? (
        <p className="text-white">Loading playlists...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.isArray(playlists) &&
            playlists.map((playlist) => (
              <Link
                key={playlist._id}
                to={`/playlist/${playlist._id}`}
                className="bg-zinc-800 hover:bg-zinc-700 p-4 rounded-lg shadow-md transition duration-200 cursor-pointer"
              >
                <h2 className="text-lg font-semibold">{playlist.name}</h2>
                <p className="text-sm text-gray-400">{playlist.description}</p>
              </Link>
            ))}

          {/* + Button */}
          <div
            onClick={() => setShowModal(true)}
            className="bg-zinc-800 hover:bg-zinc-700 p-4 rounded-lg shadow-md transition duration-200 cursor-pointer"
          >
            <h2 className="text-2xl font-extrabold">+</h2>
            <p className="text-sm text-gray-400">Add new playlist.</p>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-zinc-800 p-6 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Create Playlist</h2>
            <input
              type="text"
              value={form.name}
              onChange={handleChange}
              name="name"
              required
              placeholder="Playlist Name"
              className="w-full p-2 rounded bg-zinc-700 text-white outline-none"
            />
            <input
              type="text"
              value={form.description}
              name="description"
              onChange={handleChange}
              placeholder="Description"
              className="w-full p-2 rounded bg-zinc-700 text-white outline-none mt-[10px]"
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm text-gray-300 bg-zinc-600 hover:bg-zinc-500 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                className="px-4 py-2 text-sm text-white bg-green-500 hover:bg-green-600 rounded"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistListPage;
