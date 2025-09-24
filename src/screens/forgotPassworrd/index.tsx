import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';

const Time = [
  "2025-08-04T10:30:00Z",
  "2025-08-04T15:45:00Z",
  "2025-08-05T08:00:00Z",
  "2025-08-06T13:15:00Z",
  "2025-08-07T18:30:00Z",
];

const DateData = [
  "August 4, 2025 - 10:30 AM",
  "August 5, 2025 - 3:45 PM",
  "August 6, 2025 - 8:00 AM",
  "August 7, 2025 - 1:15 PM",
  "August 8, 2025 - 6:30 PM",
];

export default function ForgotPassword() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTimeIndex, setSelectedTimeIndex] = useState(0);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [activePicker, setActivePicker] = useState<'time' | 'date' | null>(null);

  const handleSelect = (index: number) => {
    if (activePicker === 'time') {
      setSelectedTimeIndex(index);
    } else if (activePicker === 'date') {
      setSelectedDateIndex(index);
    }
    setModalVisible(false);
  };

  const openModal = (type: 'time' | 'date') => {
    setActivePicker(type);
    setModalVisible(true);
  };

  const getModalData = () => (activePicker === 'time' ? Time : DateData);

  return (
    <View style={styles.container}>
      {/* First: ISO Time Selector */}
      <TouchableOpacity style={styles.selectButton} onPress={() => openModal('time')}>
        <Text style={styles.selectedText}>{Time[selectedTimeIndex]}</Text>
      </TouchableOpacity>

      {/* Second: Formatted Date Selector */}
      <TouchableOpacity
        style={[styles.selectButton, { marginTop: hp(5) }]}
        onPress={() => openModal('date')}
      >
        <Text style={styles.selectedText}>{DateData[selectedDateIndex]}</Text>
      </TouchableOpacity>

      {/* Shared Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              {activePicker === 'time' ? 'Select Time' : 'Select Date'}
            </Text>
            <FlatList
              data={getModalData()}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => (
                <Pressable
                  onPress={() => handleSelect(index)}
                  style={styles.timeItem}
                >
                  <Text style={styles.timeText}>{item}</Text>
                </Pressable>
              )}
            />
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#555',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectButton: {
    width: '70%',
    height: hp(6),
    backgroundColor: '#333',
    borderRadius: wp(2),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  selectedText: {
    color: '#fff',
    fontSize: wp(4),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: wp(5),
    borderTopRightRadius: wp(5),
    padding: wp(5),
    maxHeight: hp(55),
  },
  modalTitle: {
    fontSize: wp(5),
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: wp(3),
  },
  timeItem: {
    paddingVertical: wp(3),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  timeText: {
    fontSize: wp(4),
    color: '#222',
    textAlign: 'center',
  },
  cancelButton: {
    marginTop: wp(5),
    backgroundColor: '#409BFF',
    borderRadius: wp(2),
    paddingVertical: wp(3),
    alignItems: 'center',
  },
  cancelText: {
    color: '#fff',
    fontSize: wp(4),
    fontWeight: '600',
  },
});
