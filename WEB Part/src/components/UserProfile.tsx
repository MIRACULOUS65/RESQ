// User profile component that demonstrates Firebase user data storage
import { useState } from 'react';
import { useFirebaseUser } from '../hooks/useFirebaseUser';
import { updateUserFields } from '../services/userService';
import { useUser } from '@clerk/clerk-react';

const UserProfile = () => {
  const { userData, loading, error } = useFirebaseUser();
  const { user } = useUser();
  const [location, setLocation] = useState('');
  const [updateStatus, setUpdateStatus] = useState<string | null>(null);

  // Handle location update
  const handleUpdateLocation = async () => {
    if (!user || !location) return;
    
    try {
      setUpdateStatus('Updating...');
      const updated = await updateUserFields(user.id, { location });
      
      if (updated) {
        setUpdateStatus('Location updated successfully!');
        setTimeout(() => setUpdateStatus(null), 3000);
      } else {
        setUpdateStatus('Failed to update location');
      }
    } catch (err) {
      console.error('Error updating location:', err);
      setUpdateStatus('Error updating location');
    }
  };

  if (loading) {
    return <div className="p-4">Loading user data...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">Error: {error}</div>;
  }

  if (!userData) {
    return <div className="p-4">Please sign in to view your profile</div>;
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">User Profile</h2>
      
      <div className="mb-4">
        <img 
          src={userData.photoURL || 'https://via.placeholder.com/100'} 
          alt="Profile" 
          className="w-24 h-24 rounded-full mb-2"
        />
        <h3 className="text-xl font-semibold">{userData.displayName}</h3>
        <p className="text-gray-600">{userData.email}</p>
      </div>
      
      <div className="mb-4">
        <h4 className="text-lg font-medium mb-2">Current Location</h4>
        <p>{userData.location || 'No location set'}</p>
      </div>
      
      <div className="mb-4">
        <h4 className="text-lg font-medium mb-2">Update Location</h4>
        <div className="flex">
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your location"
            className="border rounded-l px-3 py-2 w-full"
          />
          <button
            onClick={handleUpdateLocation}
            className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
          >
            Update
          </button>
        </div>
        {updateStatus && (
          <p className={`mt-2 ${updateStatus.includes('success') ? 'text-green-500' : 'text-red-500'}`}>
            {updateStatus}
          </p>
        )}
      </div>
      
      <div className="mt-6">
        <h4 className="text-lg font-medium mb-2">Account Details</h4>
        <p><strong>User ID:</strong> {userData.uid}</p>
        <p><strong>Created:</strong> {userData.createdAt?.toDate().toLocaleString() || 'Unknown'}</p>
        <p><strong>Last Login:</strong> {userData.lastLogin?.toDate().toLocaleString() || 'Unknown'}</p>
      </div>
    </div>
  );
};

export default UserProfile;