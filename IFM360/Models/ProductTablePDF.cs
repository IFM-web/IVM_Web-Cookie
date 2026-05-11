using NPOI.SS.Formula.Functions;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using static QuestPDF.Helpers.Colors;

namespace IFM360.Models
{
   
        public class ProductTablePDF : IDocument
        {
            private readonly List<Records> _products;

            public ProductTablePDF(List<Records> products)
            {
                _products = products;
            }

            public DocumentMetadata GetMetadata() => DocumentMetadata.Default;

        public void Compose(IDocumentContainer container)
        {
            container.Page(page =>
            {
                page.Size(PageSizes.A4.Landscape());
               
                page.Margin(10);
                page.Header().Element(header =>
                {
                    // This header will appear only on the first page
                    header.Column(col =>
                    {
                        // Row with Logo + Company Info
                        col.Item().Row(row =>
                        {
                            // Logo on left
                            //row.RelativeColumn(1).Element(cell =>
                            //{
                               
                            //        var base64 = ";
                            //        if (base64.Contains(",")) base64 = base64.Split(',')[1];
                            //        var logoBytes = Convert.FromBase64String(base64);
                            //        cell.Image(logoBytes, ImageScaling.FitArea);
                                
                            //});

                            // Company info on right
                            row.RelativeColumn(3).Element(cell =>
                            {
                                cell.Column(col2 =>
                                {
                                    col2.Item().Text("IFM360 Pvt Ltd.").AlignCenter().FontSize(18).Bold();
                                 
                                });
                            });
                        });

                        // Optional: a space between header and table
                        col.Item().Height(10);
                    });
                });
                page.Content().Table(table =>
                {
                    table.ColumnsDefinition(columns =>
                    {
                        columns.ConstantColumn(30);   // SrNo
                        columns.RelativeColumn(1.5f);    // GuestName
                        columns.RelativeColumn(1);    // GuestPhone
                        columns.RelativeColumn(2);    // GuestCompany
                        columns.RelativeColumn(2);    // TypeOfVisitor
                        columns.RelativeColumn(2);    // HostName
                        columns.RelativeColumn(1.5f);    // HostPhone
                        columns.RelativeColumn(1);    // CardNo
                        columns.RelativeColumn(2);    // CheckInTime
                        columns.RelativeColumn(2);    // CheckOutTime
                        columns.RelativeColumn(2);    // VehicleNo
                        columns.RelativeColumn(2);    // Invited
                        //columns.RelativeColumn(1);    // Office
                        columns.RelativeColumn(2);    // image
                        columns.RelativeColumn(2);    // id
                    });

                    // HEADER
                    table.Header(header =>
                    {
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("SNo").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Guest Name").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Guest Phone").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Company").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Visitor Type").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Host Name").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Host Phone").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Card No").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Check-In").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Check-Out").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Vehicle No").FontSize(10).Bold();
                        header.Cell().Border(1).Padding(3).AlignCenter().Text("Invited").FontSize(10).Bold();
                        //header.Cell()   .Border(1).Padding(3).AlignCenter().Text("Office").FontSize(10).Bold();
                        header.Cell()   .Border(1).Padding(3).AlignCenter().Text("Image").FontSize(10).Bold();
                        header.Cell()   .Border(1).Padding(3).AlignCenter().Text("Id Image").FontSize(10).Bold();
                    });
                    int i = 1;
                    // ROWS
                    foreach (var r in _products)
                    {
                      
                        table.Cell().Border(1).Padding(3).Text(i.ToString()).AlignCenter().LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.GuestName).LineHeight(0.9f); 
                        table.Cell().Border(1).Padding(3).Text(r.GuestPhone).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.GuestCompany).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.TypeOfVisitor).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.HostName).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.HostPhone).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.CardNo).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.CheckInTime).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.CheckOutTime).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.VehicleNo).LineHeight(0.9f);
                        table.Cell().Border(1).Padding(3).Text(r.Invited).LineHeight(0.9f);
                        //table.Cell().Border(1).Padding(3).Text(r.Office).LineHeight(1.2f);
                        i++;
                        table.Cell().Border(1).Padding(3).AlignCenter().Element(cell =>
                        {
                            if (!string.IsNullOrEmpty(r.VisitorPhoto))
                            {

                                string base64 = r.VisitorPhoto;


								if (base64.Contains(","))
                                    base64 = base64.Split(',')[1];

                                var imageBytes = Convert.FromBase64String(base64);


                                cell.Image(imageBytes, ImageScaling.FitArea);
                            }
                        });

						table.Cell().Border(1).Padding(3).AlignCenter().Element(cell =>
						{
							if (!string.IsNullOrEmpty(r.VisitorId))
							{

								string base64 = r.VisitorId;


								if (base64.Contains(","))
									base64 = base64.Split(',')[1];

								var imageBytes = Convert.FromBase64String(base64);


								cell.Image(imageBytes, ImageScaling.FitArea);
							}
						});
					}

                    page.Footer()
            .AlignCenter()
            .Text(x =>
            {
                x.Span("Page ");
                x.CurrentPageNumber();
                x.Span(" of ");
                x.TotalPages();
            });
                });
            });
        }

    
}


    
}
