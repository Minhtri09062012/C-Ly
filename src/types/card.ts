export interface CardData {
  polaroidCaption: string;
  recipientLine: string;
  letterBody: string;
  senderName: string;
  dateLabel: string;
}

export const ORIGINAL_CARD_IMAGE = '/assets/aistudio/image_3fdc4168.png';

export const DEFAULT_CARD_DATA: CardData = {
  polaroidCaption: 'Cô : Trần Khánh Ly',
  recipientLine: 'Cô Trần Khánh Ly · Tổ Lịch Sử',
  letterBody:
    'Gửi cô Trần Khánh Ly kính yêu! 4 năm gắn bó cùng những thăng trầm của lịch sử dân tộc qua lời giảng truyền cảm hứng của cô là một dấu ấn không thể phai mờ trong thời gian học sinh của con. Cô đã biến những mốc son lịch sử khô khan thành những câu chuyện hào hùng, khơi dậy trong con lòng tự hào dân tộc sâu sắc. Cảm ơn cô vì sự tận tụy suốt 4 năm qua. Chúc cô luôn tràn đầy năng lượng, sức khỏe dồi dào và luôn giữ mãi tình yêu với môn Sử',
  senderName: 'Tập thể lớp 9A2',
  dateLabel: 'Kỷ niệm 4 năm',
};
