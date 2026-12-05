import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "อัปเดตใช้ได้ในแอปเดสก์ท็อปที่ติดตั้งแล้ว",
  "error.update.notReady": "อัปเดตยังไม่พร้อมติดตั้ง",
  "error.update.restartFailed": "Zopb ไม่สามารถรีสตาร์ตเพื่อติดตั้งอัปเดตได้",
  "error.update.downloadStalled": "การดาวน์โหลดอัปเดตหยุดตอบสนอง ลองอีกครั้ง",
  "error.update.downloadStopped": "การดาวน์โหลดอัปเดตหยุดลง ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองอีกครั้ง",
  "error.update.installFailed": "ติดตั้งอัปเดตไม่สำเร็จ ปิดแล้วเปิด Zopb ใหม่ แล้วลองอีกครั้ง",
  "error.update.notInstalled": "การรีสตาร์ตครั้งล่าสุดไม่ได้ติดตั้งอัปเดต รีสตาร์ตเพื่อลองอีกครั้ง",
  "error.update.notInstalledAgain": "อัปเดตไม่ได้ติดตั้งอีกครั้ง รีสตาร์ตเพื่อเปิดหน้าดาวน์โหลด แล้วติดตั้ง Zopb จากหน้านั้น",
  "error.update.needsAdministrator":
    "Zopb ติดตั้งอัปเดตเองไม่ได้ เพราะ macOS ขอรหัสผ่านผู้ดูแลระบบเพื่อแทนที่ Zopb คลิก รีสตาร์ต บนคอมพิวเตอร์เครื่องนี้ แล้วใส่รหัสผ่าน",
  "error.update.downloadFailed": "ดาวน์โหลดอัปเดตไม่สำเร็จ ลองอีกครั้ง",
  "error.update.signatureNotConfirmed":
    "Zopb ไม่สามารถยืนยันอัปเดตได้ ลองอีกครั้ง หากยังเกิดข้อผิดพลาดนี้ ให้ดาวน์โหลด Zopb จาก zopb.zeaz.dev/download",
  "error.update.checkFailed": "ตรวจหาอัปเดตไม่สำเร็จ ลองอีกครั้ง",
  "error.update.checkStalled": "การตรวจหาอัปเดตหยุดตอบสนอง ลองอีกครั้ง",
  "error.update.checkOffline": "ไม่สามารถเชื่อมต่อบริการอัปเดตได้ ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองอีกครั้ง",
  "error.update.checkUnavailable": "บริการอัปเดตไม่ตอบกลับ Zopb จะลองอีกครั้งเองในอีกไม่กี่นาที",
  "error.update.checkNoRelease": "ไม่พบอัปเดตที่เผยแพร่สำหรับแพลตฟอร์มนี้ Zopb จะลองอีกครั้งเองในอีกไม่กี่นาที",
  "error.update.managedByNix": "Nix เป็นผู้ติดตั้งอัปเดตสำหรับ Zopb ชุดนี้ อัปเดตด้วย Nix",
  "error.update.managedByHost": "โฮสต์เป็นผู้ติดตั้งอัปเดตบน Mac เครื่องนี้ อัปเดตจะพร้อมอยู่จนกว่าการบำรุงรักษาของโฮสต์จะทำงาน",
  "error.update.siblingSession":
    "ยังมีเซสชัน Zopb อื่นทำงานอยู่จากแอปพลิเคชันนี้ หยุด Zopb ในบัญชีผู้ใช้ macOS อื่นทั้งหมดก่อน แล้วติดตั้งอัปเดตอีกครั้ง",
  "error.update.siblingSessionSameAccount": "ยังมีโปรเซส Zopb อื่นทำงานอยู่ในบัญชีผู้ใช้นี้ ปิดโปรเซสนั้น แล้วติดตั้งอัปเดตอีกครั้ง",
  "error.update.siblingCheckFailed": "ไม่สามารถตรวจสอบเซสชัน Zopb อื่นได้ ลองอีกครั้งก่อนติดตั้ง",
  "error.update.readOnlyLocation":
    "Zopb ไม่สามารถติดตั้งอัปเดตจากตำแหน่งนี้ได้ ปิด Zopb ใน Finder ให้ลาก Zopb ไปไว้ในโฟลเดอร์ Applications (หากอยู่ในนั้นแล้ว ให้ลากออกแล้วลากกลับเข้าไป) จากนั้นเปิด Zopb แล้วติดตั้งอัปเดตอีกครั้ง",
  "error.update.appImageMissing":
    "Zopb ไม่สามารถติดตั้งอัปเดตได้เพราะไฟล์ AppImage ถูกย้าย เปลี่ยนชื่อ หรือแทนที่ ปิด Zopb แล้วเปิดไฟล์ AppImage อีกครั้ง",
  "error.update.appImageReadOnly":
    "Zopb ไม่สามารถติดตั้งอัปเดตในโฟลเดอร์ของไฟล์ AppImage ได้ ปิด Zopb ย้ายไฟล์ AppImage ไปไว้ในโฟลเดอร์ภายในโฟลเดอร์หลักของคุณ แล้วเปิดไฟล์และติดตั้งอัปเดตอีกครั้ง",
  "error.update.remoteDisabled": "อัปเดตจากผู้ดูแลเซิร์ฟเวอร์ถูกปิดอยู่บนคอมพิวเตอร์เครื่องนี้",
  "error.update.restartStarted": "Zopb กำลังรีสตาร์ตเพื่อติดตั้งอัปเดตอยู่แล้ว",
  "error.update.alreadyRestarting": "Zopb กำลังรีสตาร์ตอยู่แล้ว",
} as const satisfies PartialTranslation<typeof source>;
