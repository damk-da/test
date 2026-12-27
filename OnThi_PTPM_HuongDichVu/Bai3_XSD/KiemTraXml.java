import java.io.File;
import javax.xml.XMLConstants;
import javax.xml.transform.stream.StreamSource;
import javax.xml.validation.Schema;
import javax.xml.validation.SchemaFactory;
import javax.xml.validation.Validator;
import org.xml.sax.ErrorHandler;
import org.xml.sax.SAXException;
import org.xml.sax.SAXParseException;

/** Kiểm tra tệp XML theo sinhvien.xsd, in ra tất cả lỗi tìm thấy. */
public class KiemTraXml {
    static int soLoi = 0;

    static void inLoi(SAXParseException e) {
        soLoi++;
        System.out.println("  Dong " + e.getLineNumber() + ": " + e.getMessage());
    }

    public static void main(String[] args) throws Exception {
        String[] tep = args.length > 0 ? args
                : new String[] {"sinhvien.xml", "sinhvien_loi.xml"};
        Schema schema = SchemaFactory
                .newInstance(XMLConstants.W3C_XML_SCHEMA_NS_URI)
                .newSchema(new File("sinhvien.xsd"));

        for (String t : tep) {
            soLoi = 0;
            System.out.println("Kiem tra " + t);
            Validator v = schema.newValidator();
            // Không ném lỗi ngay, để liệt kê được hết các lỗi trong tệp
            v.setErrorHandler(new ErrorHandler() {
                public void warning(SAXParseException e) { }
                public void error(SAXParseException e) { inLoi(e); }
                public void fatalError(SAXParseException e) throws SAXException {
                    inLoi(e);
                    throw e;
                }
            });
            try {
                v.validate(new StreamSource(new File(t)));
            } catch (SAXParseException e) {
                // Đã in trong fatalError (XML sai cú pháp)
            }
            System.out.println(soLoi == 0 ? "  => HOP LE" : "  => KHONG HOP LE");
        }
    }
}
